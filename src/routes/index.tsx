import { createFileRoute } from "@tanstack/react-router";
import { analyzeDocumentServerFn } from "./-analyzeDocumentServerFn";
import { createServerFn } from "@tanstack/react-start";

const uploadDocumentServerFn = createServerFn().handler(async () => {
    analyzeDocumentServerFn();
});

export const Route = createFileRoute("/")({
    component: RouteComponent,
});

export function RouteComponent() {
    function upload() {
        for (let i = 0; i < 5; i++) {
            uploadDocumentServerFn();
        }
    }

    return <button onClick={upload}>Click me to trigger crash</button>;
}
