import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

const AddProductButton = () => {
  return (
    <Link to="profile/add-product" className='bg-amber-500 p-1 rounded-sm'>
      <Plus color='white' />
    </Link>
  )
}

export default AddProductButton