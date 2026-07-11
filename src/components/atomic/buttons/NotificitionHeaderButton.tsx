import {Bell} from 'lucide-react';
import { buttonVariants } from "@/components/ui/button"
import { Link } from 'react-router-dom';
import {colors} from '@/components/colors';

const NotificitionHeaderButton = () => {
  return (
    <Link
      to="/notifications"
      className={buttonVariants({ variant: "outline", size: "icon"})}
    >
      <Bell color={colors['accent-orange']}/>
    </Link>
  )
}

export default NotificitionHeaderButton;