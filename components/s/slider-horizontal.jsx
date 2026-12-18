import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gnz91gbqh.css';
import '../../css/s/sgoiqcq6f.css';
import '../../css/w/wf8-013by.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gnz91gbqh"/><path class="sgoiqcq6f"/><path class="wf8-013by"/></g>`,
		"fallback": "biskit:slider-horizontal",
	});
}

export default Component;
