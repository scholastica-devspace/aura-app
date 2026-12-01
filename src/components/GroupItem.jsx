import React from 'react'
import { Button } from '@mui/material'
import Image from '../components/Image'


const GroupItem = ({ src, groupName, groupText, onClickAdd, button, cancelbutton, onClickCancel, cancelbuttontext, className }) => {
    return (
        <div className='flex justify-between items-center'>

            <div className='flex items-center gap-x-3'>
                <div className='w-12.5 h-12.5 rounded-full'>
                    <Image src={src} />
                </div>
                <div>
                    <h2 className='font-poppins font-bold text-lg text-heading capitalize'>{groupName}</h2>
                    <h3 className='font-inter font-normal text-sm text-body/70'>{groupText}</h3>
                </div>
            </div>

            <div>

                {
                    cancelbutton &&

                    <Button onClick={onClickCancel} className='font-poppins! text-sm! bg-olive! py-2! mr-3! rounded-lg!' variant="contained">{cancelbuttontext}</Button>
                }

                <Button onClick={onClickAdd} className={`font-poppins! text-sm! py-2! mr-3! rounded-lg! ${className}`}variant="contained">{button}</Button>
            </div>

        </div>
    )
}

export default GroupItem