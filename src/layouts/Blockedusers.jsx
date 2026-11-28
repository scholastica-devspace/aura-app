import React, { useEffect, useState } from 'react'
import Icon from '../assets/icon-02.png'
import GroupItem from '../components/GroupItem'
import GroupTitle from '../components/GroupTitle'
import SerachBar from '../components/SerachBar'
import { useSelector } from 'react-redux'
import { getDatabase, onValue, ref } from 'firebase/database'

const Blockedusers = () => {

    const db = getDatabase();
    let [blockuser, setBlockuser] = useState([])
    const data = useSelector(state => state.activeuser.value)


    useEffect(() => {
        const starCountRef = ref(db, 'blocks');
        onValue(starCountRef, (snapshot) => {

            let arr = []
            snapshot.forEach(item => {

                if (item.val().blockerid == data.uid || item.val().blockedid == data.uid) {

                    arr.push({ ...item.val(), key: item.key })
                }

            })
            setBlockuser(arr)

        });

    }, [])


    return (
        <div className='w-full h-100 mt-13'>

            <SerachBar />

            <div className='mx-3 p-5 rounded-lg shadow-[0px_4px_8px_0px_rgba(0,0,0,0.3)] flex flex-col gap-y-5 bg-mute/80'>

                <GroupTitle title="Blocked Users" />

                <div className='flex flex-col gap-y-5 h-65 overflow-y-scroll'>
                    {
                        blockuser.map(item => (

                            <GroupItem src={data.uid == item.blockerid ? item.blockedprofileimage : item.blockerprofilrimage} groupName={data.uid == item.blockerid ? item.blockedname : item.blockername} groupText="Today, 8:56pm" button="Unblock" />

                        ))
                    }


                </div>

            </div>

        </div>
    )
}

export default Blockedusers