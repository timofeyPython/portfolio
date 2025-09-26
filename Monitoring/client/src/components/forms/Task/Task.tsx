import UI from "@/components/UI/index";
import { useState } from "react";
import { ListsTasks } from "@/components/forms/Task/ListsTask";
import { CreateTask } from "@/components/forms/Task/CreateTask";
import { EditTask } from "@/components/forms/Task/EditTask";
import { ITask } from "./type";

export function Task({
  grId,
  id,
  name,
  title,
  createdUserId,
  createdUserName,
}: ITask) {
  const [show, setShow] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [idTask, setIdTask] = useState<string>("");
  const changeTask = (id: string) => {
    setIdTask(id);
    setShowEdit(!showEdit);
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <h1 className="display-6">{title}</h1>
        <button
          type="button"
          className="btn btn-outline-dark"
          onClick={() => setShow(!show)}
        >
          Создать задачу
        </button>
      </div>

      <ListsTasks grId={grId} userId={id} change={changeTask} />
      <UI.MyModal show={show}>
        <CreateTask
          setShow={setShow}
          grId={grId}
          userId={id}
          userName={name}
          createdUserId={createdUserId}
          createdUserName={createdUserName}
        />
      </UI.MyModal>
      <UI.MyModal show={showEdit}>
        <EditTask setShow={setShowEdit} selectId={idTask} />
      </UI.MyModal>
    </div>
  );
}
