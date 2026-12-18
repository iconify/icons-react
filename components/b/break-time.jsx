import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ud5ufibhj.css';
import '../../css/z/zgau9oblh.css';
import '../../css/z/z3x8o5bik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ud5ufibhj"/><circle class="zgau9oblh"/><path class="z3x8o5bik"/></g>`,
		"fallback": "nodo:break-time",
	});
}

export default Component;
