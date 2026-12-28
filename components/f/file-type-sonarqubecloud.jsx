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
		"content": `<style>.i-vsz1bav {
  fill: var(--svg-color--126ed3, #126ed3);
}

.n-452gb6t {
  d: path("M23.884 14.048a7.954 7.954 0 1 0-15.859.03a7.954 7.954 0 1 0 7.616 13.293q.19-.188.358-.397a7.954 7.954 0 1 0 7.885-12.926m-1.91 13.87a6.165 6.165 0 0 1-6.154-6.154a.895.895 0 1 0-1.79 0a7.95 7.95 0 0 0 .915 3.688q-.248.358-.567.667a6.165 6.165 0 1 1 0-8.7a.895.895 0 0 0 1.263-1.263a7.95 7.95 0 0 0-5.836-2.317a6.165 6.165 0 1 1 10.51 4.266a.895.895 0 0 0 0 1.262a.895.895 0 0 0 1.262 0a7.95 7.95 0 0 0 2.038-3.52a6.165 6.165 0 0 1-1.65 12.081z");
}

.xjwa3xv2l {
  d: path("M19.032 10.608a3.98 3.98 0 0 0-2.854-1.144c-.497 0-.895.408-.895.895s.418.895.905.895h.03a2.22 2.22 0 0 1 2.217 2.188c0 .497.408.894.895.894h.01a.897.897 0 0 0 .895-.894a3.98 3.98 0 0 0-1.203-2.824zm-2.705-6.562h.1c4.603 0 8.55 3.41 9.207 7.974a.895.895 0 0 0 .885.765h.119a.895.895 0 0 0 .766-1.014a11.136 11.136 0 0 0-10.987-9.515h-.11c-.497 0-.894.408-.894.895s.407.895.894.895z");
}
</style><g class="i-vsz1bav"><path class="xjwa3xv2l"/><path class="n-452gb6t"/></g>`,
		"fallback": "vscode-icons:file-type-sonarqubecloud",
	});
}

export default Component;
