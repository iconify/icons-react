import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/h/hckvf8btf.css';
import '../../css/t/tvp7n-qrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="hckvf8btf"/><path class="tvp7n-qrr wm-a"/></g>`,
		"fallback": "withicons:volcano-solid",
	});
}

export default Component;
