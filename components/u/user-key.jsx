import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-aluxb2e.css';
import '../../css/d/de2qrel7t.css';
import '../../css/s/sr-2rjkrt.css';
import '../../css/j/jzj60ob8o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="y-aluxb2e"/><path class="de2qrel7t"/><circle class="sr-2rjkrt"/><path class="jzj60ob8o"/></g>`,
		"fallback": "nodo:user-key",
	});
}

export default Component;
