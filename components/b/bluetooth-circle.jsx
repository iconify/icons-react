import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mycvj7bnp.css';
import '../../css/v/vd4cu32sh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mycvj7bnp"/><path class="vd4cu32sh"/></g>`,
		"fallback": "biskit:bluetooth-circle",
	});
}

export default Component;
