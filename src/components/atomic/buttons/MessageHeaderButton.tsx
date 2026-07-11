import {  buttonVariants } from "@/components/ui/button"
import { MessageCircle } from 'lucide-react';
import { Link } from "react-router-dom";
import {colors} from '@/components/colors';

const MessageHeaderButton = () => {
  return (
    <>
     <Link
      to="/messages"
      className={buttonVariants({ variant: "outline", size: "icon"})}
    >
      <MessageCircle color={colors['accent-orange']} />
    </Link>
    </>
  )
}

export default MessageHeaderButton;