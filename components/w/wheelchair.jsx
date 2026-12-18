import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ks1qh0ghk.css';
import '../../css/w/wxcw1cbvh.css';
import '../../css/e/ex0z9y7ua.css';
import '../../css/y/yjmyxpr9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ks1qh0ghk"/><path class="wxcw1cbvh"/><circle class="ex0z9y7ua"/><circle class="yjmyxpr9n"/></g>`,
		"fallback": "nodo:wheelchair",
	});
}

export default Component;
