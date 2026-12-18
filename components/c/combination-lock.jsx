import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/d3t4id-8c.css';
import '../../css/y/yw9o8msxl.css';
import '../../css/y/yrd4gkbba.css';
import '../../css/g/gz2plxlbc.css';
import '../../css/i/i_5fg6rrd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="d3t4id-8c"/><path class="yw9o8msxl"/><path class="yrd4gkbba"/><path class="gz2plxlbc"/><path class="i_5fg6rrd"/></g>`,
		"fallback": "kubai-line:combination-lock",
	});
}

export default Component;
