import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e7mxn6b3m.css';
import '../../css/d/de3831x-m.css';
import '../../css/l/l455612mj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e7mxn6b3m"/><rect class="de3831x-m"/><circle class="l455612mj"/></g>`,
		"fallback": "nodo:sd-card-reader",
	});
}

export default Component;
