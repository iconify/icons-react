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
		"content": `<style>.bgdbf3b7o {
  fill: var(--svg-color--fff, #fff);
  d: path("m16.95 4.95l.28-1.26l6.45-.56l.52.67L22.67 5a7 7 0 0 1-2.43 1.62l-.2-.68z");
}

.je3-wdboh {
  fill: var(--svg-color--d2d2d2, #d2d2d2);
  d: path("M6.62 3.07c2.21-.31 4.96.38 6.98 1.43A16 16 0 0 1 21.82 2a8 8 0 0 1 3.56.69c-.42 1.13-1.75 1.66-2.88 2.44c.63-.58 1.07-1 1.52-1.55c-1.61.19-5.04.34-6.4 1.31c1.8-.15 3.2-.45 4.84-.53c-.68.73-1.32 1.45-2.22 2.25c-.7.35-1.84 1.37-2.68 2.21a8 8 0 0 1 .42 2.71c0 1.86-.56 3.78-1.4 5.8c-.03-1.98-.32-3.9-.77-5.38c-.56 1.62-.32 4.7.37 7.68a15 15 0 0 0 1.88 4c1.56.25 2.9 1.1 4.06 1.88c-3.39-.17-4.78.5-4.64 4.49c-.47-1.54-.92-2.87-.96-4.25c-.06-1.96-1.32-3.02-2.5-4.58c-2.39-3.14-4.42-6.92-4.42-10.28a7.2 7.2 0 0 1 2.27-4.96a18 18 0 0 0-5.25-2.86");
}
</style><path class="bgdbf3b7o"/><path class="je3-wdboh"/>`,
		"fallback": "vscode-icons:file-type-mako",
	});
}

export default Component;
