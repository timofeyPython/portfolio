/* eslint-disable @typescript-eslint/no-explicit-any */
import UI from "@/components/UI/index";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { clientAPI } from "@/services/utils/clientApi";
import { ListsTasks } from "@/components/forms/Task/ListsTask";
import { CreateTask } from "@/components/forms/Task/CreateTask";
import { EditTask } from "../Task/EditTask";

export function EmployeeTasks() {
  const params = useParams();
  const [user, setUser] = useState<any>({});
  const [show, setShow] = useState(false);
  const [id, setId] = useState<string>("");
  const [showEdit, setShowEdit] = useState(false);
  const changeTask = (id: string) => {
    setId(id);
    setShowEdit(!showEdit);
  };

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

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <h1>Задачи сотрудника {user?.name ? user?.name : ""}</h1>
        <button
          type="button"
          className="btn btn-outline-dark"
          onClick={() => setShow(!show)}
        >
          Создать задачу
        </button>
      </div>
      <hr />
      {user && user?.grId ? (
        <>
          <ListsTasks
            userId={params.id ? params.id : ""}
            grId={user?.grId}
            change={changeTask}
          />
          <UI.MyModal show={show}>
            <CreateTask
              setShow={setShow}
              grId={user.grId}
              userId={user.id}
              userName={user.name}
            />
          </UI.MyModal>
          <UI.MyModal show={showEdit}>
            <EditTask setShow={setShowEdit} selectId={id} />
          </UI.MyModal>
        </>
      ) : (
        <></>
      )}
    </div>
  );
}
