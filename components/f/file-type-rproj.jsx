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
		"content": `<style>.p6x3hlbjs {
  cx: 16px;
  cy: 16px;
  r: 14px;
  fill: var(--svg-color--75aadb, #75aadb);
}

.qfwms8b9b {
  fill: var(--svg-color--fff, #fff);
  d: path("M11.07 9v1.1l1.73.21v10.15h-1.7l-.03.56l.01.6h5.01v-1.16a2 2 0 0 0-.4 0h-1.6v-4.58h2.06l.95 1.4l2.77 4.16c.05.1.1.2.2.2h2.21v-1.17h-1.4q-.07.01-.14-.05l-3.12-4.6l-.08-.16a4 4 0 0 0 1.5-.74l.28-.25a4 4 0 0 0 .57-.77a3.7 3.7 0 0 0 .32-2.2a2.8 2.8 0 0 0-1.1-1.87a4.5 4.5 0 0 0-2.4-.8a24 24 0 0 0-3.22.22a8 8 0 0 1-2.4-.24m3 1.31a23 23 0 0 1 2.1-.16a3 3 0 0 1 2.07.61a2.2 2.2 0 0 1 .63 2a2 2 0 0 1-.82 1.34a4 4 0 0 1-2.21.65c-.6.05-1.18 0-1.77 0v-4.4");
}
</style><circle class="p6x3hlbjs"/><path class="qfwms8b9b"/>`,
		"fallback": "vscode-icons:file-type-rproj",
	});
}

export default Component;
