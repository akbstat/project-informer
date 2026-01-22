import { Version } from "@/object/version";

export function getVersion(): string {
    return (new Date()).toISOString().substring(0, 7);
}

export function getVersionObject(): Version {
    const now = new Date();
    let month = (now.getMonth() + 1).toString();
    month = month.length < 2 ? `0${month}` : month;
    return {
        year: now.getFullYear().toString(),
        month,
    }
}