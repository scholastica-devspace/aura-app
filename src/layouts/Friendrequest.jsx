import React, { useEffect, useState } from 'react'
import Icon from '../assets/icon-02.png'
import GroupItem from '../components/GroupItem'
import GroupTitle from '../components/GroupTitle'
import SerachBar from '../components/SerachBar'
import { getDatabase, ref, onValue, remove, push, set } from "firebase/database";
import { useSelector } from 'react-redux'


const Friendrequest = () => {
    const db = getDatabase();
    let [friendRequest, setFriendRequest] = useState([])
    const data = useSelector(state => state.activeuser.value)


    useEffect(() => {
        const starCountRef = ref(db, 'friendrequests');
        onValue(starCountRef, (snapshot) => {

            let arr = []
            snapshot.forEach(item => {

                if (item.val().receiverid == data.uid || item.val().senderid == data.uid) {

                    arr.push({ ...item.val(), key: item.key })
                }

            })
            setFriendRequest(arr)

        });

    }, [])

    const handleCancel = (item) => {
        remove(ref(db, 'friendrequests/' + item.key), {

        });

    }

    const handleAccept = (item) => {

        // console.log(item);


        set(push(ref(db, 'friends')), {
            ...item

        }).then(
            remove(ref(db, 'friendrequests/' + item.key), {

            })
        )

    }


return (

    <div className='w-full h-100 mt-13'>

        <SerachBar />

        <div className='mx-3 p-5 rounded-lg shadow-[0px_4px_8px_0px_rgba(0,0,0,0.3)] flex flex-col gap-y-5 bg-mute/80'>

            <GroupTitle title="Friend Request List" />

            <div className='flex flex-col gap-y-5 h-65 overflow-y-scroll'>
                {
                    friendRequest.map(item => (
                        item.receiverid == data.uid &&

                        <GroupItem onClickCancel={() => handleCancel(item)} onClickAdd={() => handleAccept(item)} src={item.senderprofileimage} groupName={item.sendername} groupText=" " button="Accept" cancelbutton={true} cancelbuttontext="Cancel" className="bg-heading!" />
                    ))
                }

            </div>

        </div>

    </div>
)
}

export default Friendrequest