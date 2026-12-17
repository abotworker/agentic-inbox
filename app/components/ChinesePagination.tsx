import { Button, Tooltip } from "@cloudflare/kumo";
import { CaretDoubleLeftIcon, CaretDoubleRightIcon, CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";

export function ChinesePagination({ page, setPage, perPage, totalCount }: {
	page: number;
	setPage: (page: number) => void;
	perPage: number;
	totalCount: number;
}) {
	const lastPage = Math.max(1, Math.ceil(totalCount / perPage));
	const toggle = [
		{ label: "首页", target: 1, disabled: page <= 1, Icon: CaretDoubleLeftIcon },
		{ label: "上一页", target: page - 1, disabled: page <= 1, Icon: CaretLeftIcon },
		{ label: "下一页", target: page + 1, disabled: page >= lastPage, Icon: CaretRightIcon },
		{ label: "末页", target: lastPage, disabled: page >= lastPage, Icon: CaretDoubleRightIcon },
	];
	return (
		<nav aria-label="分页" className="flex items-center gap-1">
			<span className="px-2 text-xs text-kumo-subtle" aria-live="polite">
				第 {page} / {lastPage} 页，共 {totalCount} 项
			</span>
			<form onSubmit={(event) => {
				event.preventDefault();
				const value = Number(new FormData(event.currentTarget).get("page"));
				if (Number.isInteger(value) && value >= 1 && value <= lastPage) setPage(value);
			}}>
				<input key={page} name="page" type="number" inputMode="numeric" required min={1} max={lastPage}
					defaultValue={page} aria-label="跳转到页码" title="输入页码后按回车"
					className="w-12 rounded-md border border-kumo-line bg-kumo-base py-1 text-center text-xs text-kumo-default" />
			</form>
			{toggle.map(({ label, target, disabled, Icon }) => (
				<Tooltip key={label} content={label} asChild>
					<Button variant="ghost" shape="square" size="sm" aria-label={label} icon={<Icon size={16} />} disabled={disabled} onClick={() => setPage(target)} />
				</Tooltip>
			))}
		</nav>
	);
}
