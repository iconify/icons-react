import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x-oz-tbsq.css';
import '../../css/r/rkew9t2kq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x-oz-tbsq"/><line x1="2.75" x2="21.25" y1="12" y2="12"/><path class="rkew9t2kq"/></g>`,
		"fallback": "nodo:iceberg",
	});
}

export default Component;
