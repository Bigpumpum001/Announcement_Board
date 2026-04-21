"use client";
import React from "react";
import CreateAnnoucementForm from "./CreateAnnoucementForm";
import AnnouncementList from "./AnnouncementList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function AnnouncementBoard() {
  return (
    <main className="mx-auto sm:w-2xl space-y-4 px-4 py-10">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Announcement Board</h1>
      </div>
      <Tabs defaultValue="list">
        <TabsList className="w-full space-x-2 px-2 py-6">
          <TabsTrigger value="list" className="h-9 duration-300">
            <p className="text-base">List</p>
          </TabsTrigger>
          <TabsTrigger value="create" className="h-9 duration-300">
            <p className="text-base">Create</p>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="list">
          <AnnouncementList />
        </TabsContent>
        <TabsContent value="create">
          <CreateAnnoucementForm />
        </TabsContent>
      </Tabs>
    </main>
  );
}

export default AnnouncementBoard;
