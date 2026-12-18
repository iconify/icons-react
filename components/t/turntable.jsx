import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ddvgu8bvv.css';
import '../../css/s/st3vrhyzs.css';
import '../../css/v/v_3ws5bim.css';
import '../../css/o/onszgxv9d.css';
import '../../css/f/ffgjhngps.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ddvgu8bvv"><path class="st3vrhyzs"/><path class="v_3ws5bim"/><path class="onszgxv9d"/><path class="ffgjhngps"/></g>`,
		"fallback": "biskit:turntable",
	});
}

export default Component;
