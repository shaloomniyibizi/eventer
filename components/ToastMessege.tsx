interface ToastMessegeProps {
  title?: string;
  description: string;
}
const ToastMessege = ({ title, description }: ToastMessegeProps) => {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      <p>{description}.</p>
    </div>
  );
};

export default ToastMessege;
