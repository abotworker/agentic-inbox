import { Folders } from "shared/folders";

const systemFolderNames: Readonly<Record<string, string>> = Object.freeze({
	[Folders.INBOX]: "收件箱",
	[Folders.SENT]: "已发送",
	[Folders.DRAFT]: "草稿箱",
	[Folders.ARCHIVE]: "归档",
	[Folders.TRASH]: "废纸篓",
	[Folders.SPAM]: "垃圾邮件",
});

export function folderNameZh(id: string, name = id): string {
	return Object.hasOwn(systemFolderNames, id) ? systemFolderNames[id] : name;
}

const apiMessages = new Map<string, string>([
	["Not found", "找不到请求的资源。"],
	["Mailbox ID required", "缺少邮箱标识。"],
	["Mailbox already exists", "该邮箱已经存在。"],
	["Mailbox creation is restricted to configured EMAIL_ADDRESSES", "只能创建 EMAIL_ADDRESSES 配置中允许的邮箱。"],
	["Email not found", "找不到这封邮件。"],
	["Original email not found", "找不到原始邮件。"],
	["Folder not found", "找不到文件夹。"],
	["Folder not found or cannot be deleted", "文件夹不存在或无法删除。"],
	["Folder name must contain alphanumeric characters", "请输入有效的文件夹名称。"],
	["Folder with this name already exists", "该名称的文件夹已存在。"],
	["Attachment not found", "找不到附件。"],
	["Attachment file not found", "找不到附件文件。"],
	["From address must match the mailbox email address", "发件地址必须与当前邮箱地址一致。"],
	["Invalid sender email address", "发件邮箱地址无效。"],
	["Rate limit exceeded: max 20 emails per hour per mailbox", "已达发送上限：每个邮箱每小时最多发送 20 封。"],
	["Rate limit exceeded: max 100 emails per day per mailbox", "已达发送上限：每个邮箱每天最多发送 100 封。"],
]);

export function apiErrorZh(status: number, message?: unknown): string {
	if (typeof message === "string" && apiMessages.has(message)) return apiMessages.get(message)!;
	if (status === 400 || status === 422) return "请求参数有误，请检查填写的内容。";
	if (status === 401 || status === 403) return "无法访问，请重新登录或检查访问权限。";
	if (status === 404) return "找不到请求的资源。";
	if (status === 409) return "请求与已有内容冲突，请刷新后重试。";
	if (status === 429) return "操作过于频繁，请稍后再试。";
	return `请求失败（HTTP ${status}），请稍后重试。`;
}

export function visibleErrorZh(error: unknown, fallback: string): string {
	// ApiError exposes a localized message. Do not show browser or transport errors in English.
	if (error instanceof Error && error.name === "ApiError") return error.message;
	if (error instanceof Error && (error.name === "AbortError" || error.name === "TimeoutError")) {
		return "请求超时，请检查网络后重试。";
	}
	return fallback;
}
