"use client";

import React from "react";
import { Modal } from "@/components/universal/Modal";
import { useUser } from "@/hooks/useUser";
import { UserFormData } from "@/schema/UserSchema";
import { EmployeeForm } from "./EmployeeForm";
import { useUsers } from "@/hooks/useUsers";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function CreateEmployeeModal({ isOpen, onClose }: Props) {
  if (!isOpen) return null;

  const { createUser } = useUsers();

  async function handleCreate(data: UserFormData) {
    // createUserAsync should return the created user or throw on error
    if (!createUser) throw new Error("Create action not available.");
    const userData = { id: Date.now(), ...data };
    createUser(userData);
    onClose();
  }

  return (
    <Modal title="Create Employee" onClose={onClose}>
      <EmployeeForm onSubmit={handleCreate} onCancel={onClose} submitLabel="Create" />
    </Modal>
  );
}