import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/w/w2j-b166j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="w2j-b166j"/><line x1="7.75" x2="16.5" y1="8.5" y2="8.5"/><line x1="7.75" x2="16.5" y1="11.75" y2="11.75"/></g>`,
		"fallback": "nodo:coin-peso",
	});
}

export default Component;
