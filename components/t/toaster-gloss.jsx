import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/l/lcy68feam.css';
import '../../css/n/nz1j52bkc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="lcy68feam wm-k"/><path class="nz1j52bkc wm-a"/></g>`,
		"fallback": "withicons:toaster-gloss",
	});
}

export default Component;
