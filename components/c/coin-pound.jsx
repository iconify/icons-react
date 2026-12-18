import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/p/p1hot_bwt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="p1hot_bwt"/><line x1="8.75" x2="15" y1="17" y2="17"/><line x1="8.25" x2="12.75" y1="12.75" y2="12.75"/></g>`,
		"fallback": "nodo:coin-pound",
	});
}

export default Component;
