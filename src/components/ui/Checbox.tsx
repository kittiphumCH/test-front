import React from 'react'

const Checbox = ( { checked, onChange }: { checked: boolean, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void } ) => {
  return (
    <div className='flex items-center gap-2'>
        <input type="checkbox" checked={checked} onChange={onChange} className='checkbox checkbox-primary' />
        {/* <label>Checkbox</label> */}
    </div>  
  )
}

export default Checbox
