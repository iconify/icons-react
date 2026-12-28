import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.b9h-sy9pa {
  fill: var(--svg-color--1670db, #1670db);
  d: path("M22.2 4.1h.37q.87 0 1.3.75l5.91 10.4q.44.75 0 1.5l-5.9 10.4q-.44.76-1.31.76h-.37l-1.94-2.43l4.95-8.72q.43-.76 0-1.52l-4.95-8.72z");
}

.lq88rs_1w {
  fill: var(--svg-color--ef2629, #ef2629);
  d: path("M8.13 4.85q.43-.76 1.3-.76h3.69L6.79 15.24q-.42.76 0 1.52l6.33 11.15H9.43q-.87 0-1.3-.76l-5.91-10.4q-.44-.75 0-1.5z");
}

.yhfo7otst {
  fill: var(--svg-color--38f, #38f);
  d: path("M17.21 4.85q.43-.76 1.3-.76h3.69l-6.32 11.15q-.43.76 0 1.52L22.2 27.9h-3.69q-.87 0-1.3-.76l-5.91-10.4q-.43-.75 0-1.5z");
}
</style><path class="lq88rs_1w"/><path class="b9h-sy9pa"/><path class="yhfo7otst"/>`,
		"fallback": "vscode-icons:file-type-swan",
	});
}

export default Component;
