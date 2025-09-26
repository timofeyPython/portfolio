import { Task } from "@/components/forms/Task/Task";
import { clientAPI } from "@/services/utils/clientApi";
import { IGetEmployee } from "@/types/general";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";
import { selectUser } from "@/store/selectors";

export function EmployeePage() {
  const [user, setUser] = useState<IGetEmployee | null>(null);
  const params = useParams();
  const createdUser = useAppSelector(selectUser);
  useEffect(() => {
    const api = clientAPI({
      method: "GET",
      path: `users/${params.id}`,
    });
    const fetchData = async () => {
      const user = await api();
      setUser(user);
    };
    fetchData();
  }, [params.id]);
  return user ? (
    <Task
      grId={user.grId}
      id={user.id}
      name={user.name}
      createdUserId={createdUser.info.id}
      createdUserName={createdUser.info.name}
      title={`Задачи сотрудника ${user?.name ? user?.name : ""}`}
    />
  ) : (
    <></>
  );
}
