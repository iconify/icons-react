import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a1tg7hvhm.css';
import '../../css/i/i--ndoboe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a1tg7hvhm"/><path class="i--ndoboe"/><line x1="6.343" x2="11.293" y1="12.957" y2="17.907"/></g>`,
		"fallback": "nodo:glue-stick",
	});
}

export default Component;
