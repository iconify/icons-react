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
		"content": `<style>.ivo003b4g {
  fill: var(--svg-color--005d5d, #005d5d);
  d: path("M29.99 27.85V30h-6.46v-2.16zM8.46 21.39h2.15v2.15h12.92v4.3H8.46V25.7H6.3v-2.15H4.15V8.46h4.31zM4.16 8.46H2V2h2.15z");
}

.kougmy-lf {
  fill: var(--svg-color--9cf3f3, #9cf3f3);
  d: path("M30 14.92v13.73h-2.7v-9.42h-3.76v-4.3zM17.08 4.7v3.76h-2.16v8.62h8.61v2.69H9.81v-2.7h2.42V4.98h.54V4.7H3.35V2h13.73z");
}

.w3v2zy8xw {
  fill: var(--svg-color--09c3c3, #09c3c3);
  d: path("M14.93 8.46h-2.15v10.77h10.75v-2.15h4.31v11.3h-4.3v-1.1H10.27v-5.36H4.43V8.46H3.35v-4.3h11.58z");
}
</style><path class="kougmy-lf"/><path class="w3v2zy8xw"/><path class="ivo003b4g"/>`,
		"fallback": "vscode-icons:file-type-plumber",
	});
}

export default Component;
