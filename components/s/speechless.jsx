import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="6.75" x2="10.75" y1="9.5" y2="9.5"/><line x1="13.25" x2="17.25" y1="9.5" y2="9.5"/><line x1="9" x2="15" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:speechless",
	});
}

export default Component;
