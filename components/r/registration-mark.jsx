import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v90gbqbox.css';
import '../../css/o/ons53cb4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="v90gbqbox"/><circle class="ons53cb4g"/><line x1="12" x2="12" y1="2.75" y2="21.25"/><line x1="2.75" x2="21.25" y1="12" y2="12"/></g>`,
		"fallback": "nodo:registration-mark",
	});
}

export default Component;
