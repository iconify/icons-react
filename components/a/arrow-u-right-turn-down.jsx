import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nj2nl2bks.css';
import '../../css/o/ota1vdboq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nj2nl2bks"/><path class="ota1vdboq"/></g>`,
		"fallback": "nodo:arrow-u-right-turn-down",
	});
}

export default Component;
