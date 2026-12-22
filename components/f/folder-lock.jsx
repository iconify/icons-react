import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/o7hk32bnm.css';
import '../../css/o/ovbggjswg.css';
import '../../css/y/yib4fjjjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="o7hk32bnm"/><path class="ovbggjswg"/><path class="yib4fjjjh"/></g>`,
		"fallback": "matita:folder-lock",
	});
}

export default Component;
