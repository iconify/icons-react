import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/a/at6v2z1pt.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/f/f19t7-6vf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="at6v2z1pt"/><circle class="k5cuun4bu"/><circle class="f19t7-6vf"/></g>`,
		"fallback": "nodo:more-circle",
	});
}

export default Component;
