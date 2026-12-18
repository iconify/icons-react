import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yowmedyjc.css';
import '../../css/b/bwvin5-4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yowmedyjc"/><path class="bwvin5-4n"/></g>`,
		"fallback": "nodo:eye-check",
	});
}

export default Component;
