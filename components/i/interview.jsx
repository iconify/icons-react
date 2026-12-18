import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfl1eqb2k.css';
import '../../css/f/f-6vsgzky.css';
import '../../css/f/fe998p9ua.css';
import '../../css/n/nbentqcya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="sfl1eqb2k"/><path class="f-6vsgzky"/><circle class="fe998p9ua"/><path class="nbentqcya"/></g>`,
		"fallback": "nodo:interview",
	});
}

export default Component;
