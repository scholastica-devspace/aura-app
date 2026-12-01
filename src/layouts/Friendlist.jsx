import React, { useEffect, useState } from 'react'
import Icon from '../assets/icon-02.png'
import GroupItem from '../components/GroupItem'
import GroupTitle from '../components/GroupTitle'
import SerachBar from '../components/SerachBar'
import { getDatabase, ref, onValue, remove, push, set } from "firebase/database";
import { useSelector } from 'react-redux'

const Friendlist = () => {

    const db = getDatabase();
    let [friend, setFriend] = useState([])
    const data = useSelector(state => state.activeuser.value)



    useEffect(() => {
        const starCountRef = ref(db, 'friends');
        onValue(starCountRef, (snapshot) => {

            let arr = []
            snapshot.forEach(item => {

                if (item.val().receiverid == data.uid || item.val().senderid == data.uid) {

                    arr.push({ ...item.val(), key: item.key })
                }

            })
            setFriend(arr)

        });

    }, [])

    const handleBlock = (item) => {

        if (data.uid == item.senderid) {

            set(push(ref(db, 'blocks')), {
                blockerid: item.senderid,
                blockername: item.sendername,
                blockerprofileimage: item.senderprofileimage,
                blockedid: item.receiverid,
                blockedname: item.receivername,
                blockedprofileimage: item.receiverprofileimage

            }).then(
                remove(ref(db, 'friends/' + item.key), {

                })
            )

        } else if (data.uid == item.receiverid) {

            set(push(ref(db, 'blocks')), {
                blockedid: item.senderid,
                blockedname: item.sendername,
                blockedprofileimage: item.senderprofileimage,
                blockerid: item.receiverid,
                blockername: item.receivername,
                blockerprofilrimage: item.receiverprofileimage

            }).then(
                remove(ref(db, 'friends/' + item.key), {

                })
            )

        }


    }


    return (
        <div className='w-full h-100'>

            <SerachBar />

            <div className='mx-3 p-5 rounded-lg shadow-[0px_4px_8px_0px_rgba(0,0,0,0.3)] flex flex-col gap-y-5 bg-mute/80'>

                <GroupTitle title="Friends" />

                <div className='flex flex-col gap-y-5 h-65  overflow-y-scroll'>

                    {
                        friend.map(item => (

                            <GroupItem onClickAdd={() => handleBlock(item)} src={data.uid == item.senderid ? item.receiverprofileimage : item.senderprofileimage} groupName={data.uid == item.senderid ? item.receivername : item.sendername} groupText="Dinner?" button="Block" className="bg-heading!" />

                        ))

                    }

                </div>

            </div>

        </div>
    )
}

export default Friendlist