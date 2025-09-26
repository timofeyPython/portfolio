import { useAppSelector } from "@/store/hooks";
import { selectUser } from "@/store/selectors";
import { Task } from "@/components/forms/Task/Task";

export function MyTasksPage() {
  const user = useAppSelector(selectUser);
  return (
    <Task
      grId={user.info.grId}
      id={user.info.id}
      name={user.info.name}
      title="Мои работы"
      createdUserId={user.info.id}
      createdUserName={user.info.name}
    />
  );
}
