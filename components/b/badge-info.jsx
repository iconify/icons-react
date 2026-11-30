import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tr961_gcx.css';
import '../../css/k/kue63n9at.css';
import '../../css/y/ysmu8yb9k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="tr961_gcx"/><path class="kue63n9at"/><path class="ysmu8yb9k"/></g>`,
		"fallback": "kubai-line:badge-info",
	});
}

export default Component;
