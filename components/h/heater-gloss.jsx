import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/p/pc8538bpd.css';
import '../../css/g/gt-mu9z0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="pc8538bpd wm-k"/><path class="gt-mu9z0b wm-s"/></g>`,
		"fallback": "withicons:heater-gloss",
	});
}

export default Component;
