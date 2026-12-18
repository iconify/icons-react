import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/r/rzyzgqcqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="rzyzgqcqn"/><line x1="3" x2="9.75" y1="12" y2="12"/><line x1="14.25" x2="21" y1="12" y2="12"/><line x1="12" x2="12" y1="14.25" y2="21"/></g>`,
		"fallback": "nodo:steering-wheel",
	});
}

export default Component;
