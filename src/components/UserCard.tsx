interface UserCardProps {
  name: string;
  email: string;
  age: number;
}

const UserCard = ({ name, email, age }: UserCardProps) => {
  return (
    <div className="border border-gray-300 rounded-md p-4 shadow-md flex flex-col gap-2">
      <h1 className="text-lg font-bold">{name}</h1>
      <p className="text-sm text-gray-500">{email}</p>
      <p className="text-sm text-gray-500">{age}</p>
    </div>
  );
};

export default UserCard;
