'use client'

import { Todo } from '@/interfaces/todo.interface';
import React, { useState, useEffect, useRef } from 'react'
import { createTodo, getTodos, updateTodo, deleteTodo } from '@/services/todos.service';
import { formatDate } from '@/utils/dateFormat';
import DataTable, { TableColumn } from 'react-data-table-component';
import Modal from '@/components/ui/Modal';
import datatableTheme from '@/themes/datatableTheme';
import Swal from 'sweetalert2';
import { FaRegTrashCan } from "react-icons/fa6";
import { MdEdit } from "react-icons/md";
import { GrFormView } from "react-icons/gr";
import { toast, ToastContainer } from 'react-toastify';

const Page = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState({
    id: '',
    todoName: '',
    todoDescription: '',
    dueDate: '',
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [modalStatus, setModalStatus] = useState<'add' | 'edit' | 'view' | null>(null);
  const columns = [
    {
      name: 'ID',
      selector: (row: Todo) => row.id,
      omit: true,
    },
    {
      name: 'No.',
      cell: (_row: Todo, index: number) => {
        // คำนวณ index ที่ถูกต้องโดยใช้ currentPage และ rowsPerPage
        return (currentPage - 1) * rowsPerPage + index + 1;
      },
    },
    {
      name: 'Title',
      selector: (row: Todo) => row.todoName,
    },
    {
      name: 'Description',
      selector: (row: Todo) => row.todoDescription,
    },
    {
      name: 'Due Date',
      selector: (row: Todo) => row.dueDate ? formatDate(row.dueDate) : '',
    },
    {
      name: 'Action',
      selector: (row: Todo) => row.id,
      cell: (row: Todo) => (
        <div className='flex gap-2'>
          <button className="btn btn-accent text-2xl" onClick={() => handleOpenViewModal(row)}>
            <GrFormView className='text-2xl' />
          </button>
          <button className="btn btn-warning" onClick={() => handleOpenEditModal(row)}>
            <MdEdit />
          </button>
          <button className="btn btn-error" onClick={() => handleDeleteTodo(row.id)}>
            <FaRegTrashCan />
          </button>
        </div>
      ),
      width: '150px',
    }
  ]

  useEffect(() => {
    getTodos().then((todos) => {
      setTodos(todos);
      setLoading(false);
    });
  }, []);

    const handleUpdateTodo = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const updateData = {
      todoName: formData.todoName,
      todoDescription: formData.todoDescription,
      dueDate: formData.dueDate,
    };

    updateTodo(formData.id, updateData).then(() => { 
      toast.success(
        'Todo updated successfully',
        {
          position: "bottom-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
        });
      handleCloseModal();
      getTodos().then((todos) => {
        setTodos(todos);
      });
    });
  }

  const handleDeleteTodo = (id: string) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this todo?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        deleteTodo(id).then(() => {
          toast.success(
            'Todo deleted successfully',
            {
              position: "bottom-right",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
            });
          getTodos().then((todos) => {
            setTodos(todos);
          });
        });
      }
    });
  }

  const handleShowModal = (status: 'add' | 'edit' | 'view') => {
    setShowModal(true);
    setModalStatus(status);
  }

  const handleAddTodo = () => {
    handleShowModal('add');
  }

  const handleOpenViewModal = (row: Todo) => {
    setFormData({
      id: row.id,
      todoName: row.todoName,
      todoDescription: row.todoDescription,
      dueDate: row.dueDate ? new Date(row.dueDate).toISOString().split('T')[0] : '',
    });
    handleShowModal('view');
  }

  const handleOpenEditModal = (row: Todo) => {
    setFormData({
      id: row.id,
      todoName: row.todoName,
      todoDescription: row.todoDescription,
      dueDate: row.dueDate ? new Date(row.dueDate).toISOString().split('T')[0] : '',
    });
    handleShowModal('edit');
  }

  const handleCloseModal = () => {
    setShowModal(false);
    setModalStatus(null);
    setFormData({
      id: '',
      todoName: '',
      todoDescription: '',
      dueDate: '',
    });
  }

  const handleSubmitForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    Swal.fire({
      title: 'Are you sure?',
      text: 'You want to add this todo?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, add it!'
    }).then((result) => {
      if (result.isConfirmed) {
        createTodo({
          ...formData,
          todoStatus: 'Not Done',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        } as Todo).then(() => {
          toast.success(
            'Todo added successfully',
            {
              position: "bottom-right",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
            });
          handleCloseModal();
          getTodos().then((todos) => {
            setTodos(todos);
          });
        }).catch(() => {
          toast.error('Failed to add todo');
        });
      }
    });
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleRowsPerPageChange = (newRowsPerPage: number, page: number) => {
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(page);
  };

  return (
    <div className='flex flex-col h-screen '>
      <ToastContainer />
      <div className='container border-gray-300 col-span-3'>
        <div className='flex flex-col items-center justify-center gap-4'>
          <div className='flex justify-between items-center gap-4 w-full'>
            <h1 className='text-4xl font-bold text-primary'>Todo List</h1>
            <button className='btn btn-primary' onClick={handleAddTodo}>Add Todo</button>
          </div>

          <DataTable
            className='table table-zebra table-pin-cols'
            columns={columns as TableColumn<Todo>[]}
            data={todos}
            pagination
            paginationServer={false}
            onChangePage={handlePageChange}
            onChangeRowsPerPage={handleRowsPerPageChange}
            progressPending={loading}
            customStyles={datatableTheme}
          />

        </div>
      </div>

      {showModal && (
        <Modal title={modalStatus === 'edit' ? 'Edit Todo' : modalStatus === 'view' ? 'View Todo' : 'Add Todo'} onClose={handleCloseModal} size='6xl'>
          <form
            ref={formRef}
            onSubmit={modalStatus === 'add' ? handleSubmitForm : handleUpdateTodo}
            className='flex flex-col gap-4'
          >
            <div
              className="grid grid-cols-2 gap-4"
            >
              <label className="floating-label">
                <span>Todo Name</span>
                <input
                  name='todoName'
                  value={formData.todoName}
                  onChange={(e) => setFormData({ ...formData, todoName: e.target.value })}
                  type="text"
                  placeholder="Todo Name"
                  className="input input-md validator"
                  readOnly={modalStatus === 'view'}
                  required
                />
              </label>

              <label className="floating-label">
                <span>Due Date</span>
                <input
                  name='dueDate'
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  type="date"
                  placeholder="Due Date"
                  className="input input-md validator"
                  readOnly={modalStatus === 'view'}
                />
              </label>

              <label className="floating-label">
                <span>Todo Description</span>
                <textarea
                  name='todoDescription'
                  value={formData.todoDescription}
                  placeholder="Todo Description"
                  onChange={(e) => setFormData({ ...formData, todoDescription: e.target.value })}
                  className="textarea textarea-md validator"
                  readOnly={modalStatus === 'view'}
                />
              </label>
            </div>
            {(modalStatus === 'add' || modalStatus === 'edit') && (
              <button type='submit' className="btn btn-primary">
                {modalStatus === 'add' ? 'Add Todo' : 'Update Todo'}
              </button>
            )}
          </form>
        </Modal>
      )}
    </div >
  )
}

export default Page
