import React, { useEffect, useState } from 'react'
import Icon from '../assets/icon-02.png'
import GroupItem from '../components/GroupItem'
import GroupTitle from '../components/GroupTitle'
import SerachBar from '../components/SerachBar'
import { getDatabase, ref, onValue, set, push } from "firebase/database";
import { useSelector } from 'react-redux'


const Userlist = () => {

    const db = getDatabase();
    const [allusers, setAllUsers] = useState([])
    const data = useSelector(state => state.activeuser.value)


    useEffect(() => {
        const starCountRef = ref(db, 'users');
        onValue(starCountRef, (snapshot) => {

            let arr = []
            snapshot.forEach(item => {

                if (data.uid != item.val().userid) {

                    arr.push(item.val())
                }

            })
            setAllUsers(arr)

        });

    }, [])

    const handleAdd = (item) => {

        set(push(ref(db, 'friendrequests')), {
            senderid: data.uid,
            sendername: "Julius",
            receiverid: item.userid,
            receivername: item.name
        });
    }

    return (

        <div className='w-full h-100'>

            <SerachBar />

            <div className='mx-3 p-5 rounded-lg shadow-[0px_4px_8px_0px_rgba(0,0,0,0.3)] flex flex-col gap-y-5 bg-mute/80'>

                <GroupTitle title="User List" />

                <div className='flex flex-col gap-y-5 h-65  overflow-y-scroll'>

                    {
                        allusers.map(item => (
                            <GroupItem onClickAdd={() => handleAdd(item)} src={Icon} groupName={item.name} groupText={item.email} button="Add" />
                        ))
                    }

                </div>

            </div>

        </div>
    )
}

export default Userlist