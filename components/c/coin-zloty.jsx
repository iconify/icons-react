import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/v/v6spjnt8p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="v6spjnt8p"/><line x1="15" x2="15" y1="6.5" y2="15.5"/><line x1="13.25" x2="16.75" y1="12.25" y2="10.25"/></g>`,
		"fallback": "nodo:coin-zloty",
	});
}

export default Component;
