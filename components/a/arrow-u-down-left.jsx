import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s3emi36_s.css';
import '../../css/n/necj_vbcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s3emi36_s"/><path class="necj_vbcc"/></g>`,
		"fallback": "nodo:arrow-u-down-left",
	});
}

export default Component;
