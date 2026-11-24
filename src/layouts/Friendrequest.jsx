import React from 'react'
import Icon from '../assets/icon-02.png'
import GroupItem from '../components/GroupItem'
import GroupTitle from '../components/GroupTitle'
import SerachBar from '../components/SerachBar'

const Friendrequest = () => {
    return (
        <div className='w-full h-100 mt-13'>

            <SerachBar />

            <div className='mx-3 p-5 rounded-lg shadow-[0px_4px_8px_0px_rgba(0,0,0,0.3)] flex flex-col gap-y-5 bg-mute/80'>

                <GroupTitle title="Friend Request List" />

                <div className='flex flex-col gap-y-5 h-65 overflow-y-scroll'>
                    <GroupItem src={Icon} groupName="Raghav" groupText="Dinner?" button="Accept" />
                    <GroupItem src={Icon} groupName="Swathi" groupText="Sure!" button="Accept" />
                    <GroupItem src={Icon} groupName="Kiran" groupText="Hi....." button="Accept" />
                    <GroupItem src={Icon} groupName="Tejeshwini C" groupText="I will call him today." button="Accept" />
                    <GroupItem src={Icon} groupName="Raghav" groupText="Dinner?" button="Accept" />
                    <GroupItem src={Icon} groupName="Swathi" groupText="Sure!" button="Accept" />
                    <GroupItem src={Icon} groupName="Kiran" groupText="Hi....." button="Accept" />
                    <GroupItem src={Icon} groupName="Tejeshwini C" groupText="I will call him today." button="Accept" />
                </div>

            </div>

        </div>
    )
}

export default Friendrequest