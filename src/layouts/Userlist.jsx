import GroupItem from '../components/GroupItem'
import GroupTitle from '../components/GroupTitle'
import SerachBar from '../components/SerachBar'
import { useEffect, useState } from 'react'
import { getDatabase, ref, onValue, set, push } from "firebase/database";
import { useSelector } from 'react-redux'


const Userlist = () => {

    const db = getDatabase();
    const [allusers, setAllUsers] = useState([])
    const data = useSelector(state => state.activeuser.value)
    const [concateFriendRequest, setConcateFriendRequest] = useState([])
    const [concateFriend, setConcateFriend] = useState([])
    const [concateBlock, setConcateBlock] = useState([])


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
            sendername: data.displayName,
            senderprofileimage: data.photoURL,
            receiverid: item.userid,
            receivername: item.name,
            receiverprofileimage: item.profileimage
        });
    }

    useEffect(() => {
        const starCountRef = ref(db, 'friendrequests');
        onValue(starCountRef, (snapshot) => {

            let arr = []
            snapshot.forEach(item => {

                arr.push(item.val().senderid + item.val().receiverid)

            })
            setConcateFriendRequest(arr)

        });

    }, [])

    useEffect(() => {
        const starCountRef = ref(db, 'friends');
        onValue(starCountRef, (snapshot) => {

            let arr = []
            snapshot.forEach(item => {

                arr.push(item.val().senderid + item.val().receiverid)

            })
            setConcateFriend(arr)

        });

    }, [])

    useEffect(() => {
        const starCountRef = ref(db, 'blocks');
        onValue(starCountRef, (snapshot) => {

            let arr = []
            snapshot.forEach(item => {

                arr.push(item.val().blockerid + item.val().blockedid)

            })
            setConcateBlock(arr)

        });

    }, [])

    return (

        <div className='w-full h-100'>

            <SerachBar />

            <div className='mx-3 p-5 rounded-lg shadow-[0px_4px_8px_0px_rgba(0,0,0,0.3)] flex flex-col gap-y-5 bg-mute/80'>

                <GroupTitle title="User List" />

                <div className='flex flex-col gap-y-5 h-65  overflow-y-scroll'>

                    {
                        allusers.map(item => (

                            // concateBlock.includes(data.uid + item.userid) || concateBlock.includes(item.userid + data.uid) ?

                            // <GroupItem src={item.profileimage} groupName={item.name} groupText={item.email} button="Blocked" />

                            concateBlock.includes(data.uid + item.userid) ?

                            <GroupItem src={item.profileimage} groupName={item.name} groupText={item.email} button="Blocked" className="bg-red-600!" />

                            :

                            concateBlock.includes(item.userid + data.uid) ?

                            <GroupItem src={item.profileimage} groupName={item.name} groupText={item.email} button="User Not Found" className="bg-gray-400!" />

                            :

                                    concateFriend.includes(data.uid + item.userid) ||
                                        concateFriend.includes(item.userid + data.uid) ?

                                        <GroupItem src={item.profileimage} groupName={item.name} groupText={item.email} button="Friend" className="bg-heading!"/>

                                        :

                                        concateFriendRequest.includes(data.uid + item.userid) ||
                                            concateFriendRequest.includes(item.userid + data.uid)
                                            ?

                                            <GroupItem src={item.profileimage} groupName={item.name} groupText={item.email} button="Pending" className="bg-heading!" />
                                            :
                                            <GroupItem onClickAdd={() => handleAdd(item)} src={item.profileimage} groupName={item.name} groupText={item.email} button="Add" className="bg-heading!" />

                        ))
                    }

                </div>

            </div>
            z
        </div>
    )
}

export default Userlist