import React from 'react'

import Icon from '../assets/icon-02.png'
import GroupItem from '../components/GroupItem'
import GroupTitle from '../components/GroupTitle'
import SerachBar from '../components/SerachBar'

const Grouplist = () => {
    return (
        <div className='w-full h-100'>

            <SerachBar />

            <div className='mx-3 p-5 rounded-lg shadow-[0px_4px_8px_0px_rgba(0,0,0,0.3)] flex flex-col gap-y-5 bg-mute/80'>

                <GroupTitle title="Group List" />

                <div className='flex flex-col gap-y-5 h-65 overflow-y-scroll'>
                    <GroupItem src={Icon} groupName="Friends Reunion" groupText="Hi Guys, Wassup!" button="Join" />
                    <GroupItem src={Icon} groupName="Friends Forever" groupText="Good to see you." button="Join" />
                    <GroupItem src={Icon} groupName="Crazy Cousins" groupText="What plans today?" button="Join" />
                    <GroupItem src={Icon} groupName="Friends Reunion" groupText="Hi Guys, Wassup!" button="Join" />
                    <GroupItem src={Icon} groupName="Friends Forever" groupText="Good to see you." button="Join" />
                    <GroupItem src={Icon} groupName="Crazy Cousins" groupText="What plans today?" button="Join" />
                </div>

            </div>

        </div>
    )
}

export default Grouplist