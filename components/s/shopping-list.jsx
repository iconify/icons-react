import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z43bbkz0s.css';
import '../../css/k/k8e0vubqu.css';
import '../../css/p/pb8op5b7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z43bbkz0s"/><path class="k8e0vubqu"/><line x1="12.75" x2="16.75" y1="13" y2="13"/><circle class="pb8op5b7k"/><line x1="12.75" x2="15.25" y1="17.25" y2="17.25"/></g>`,
		"fallback": "nodo:shopping-list",
	});
}

export default Component;
