"use client";

import React, { useContext } from "react";
import Image from "next/image";
import { userdetailcontext } from "@/context/userdetailcontext";
import { Button } from "../button";
import { Card, CardContent } from "../card";
import EmptyWorkspace from "./EmptyWorkspace";

function WorkspaceBody() {
  const context = useContext(userdetailcontext) || {};
  const { userdetail } = context;

  const credits =
    userdetail?.credits !== undefined &&
    userdetail?.credits !== null
      ? userdetail.credits
      : 1000;

  return (
    <div>
      <div className="flex justify-between items-center">
        <h2 className="text-4xl font-medium">Workspace</h2>

        <h2 className="text-green-800 bg-blue-200 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-green-600 hover:text-white transition-all duration-300 ease-in-out font-semibold">
          Remaining Credits: {credits}
        </h2>
      </div>

      <Card className="mt-5 flex justify-between items-center p-4 border rounded-lg">
        <div className="flex items-center gap-5">
          <Image
            src="/github.svg"
            alt="github"
            width={100}
            height={100}
          />

          <h2 className="text-lg">
            Connect GitHub & Add Repository
          </h2>
        </div>

        <div>
          <Button>Install</Button>
        </div>
      </Card>

      <Card className="mt-10">
        <CardContent>
          <EmptyWorkspace />
        </CardContent>
      </Card>
    </div>
  );
}

export default WorkspaceBody;