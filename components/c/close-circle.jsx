import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oxf02o85z.css';
import '../../css/t/t1b0mcevi.css';
import '../../css/p/pm1ax2bjn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oxf02o85z"/><path class="t1b0mcevi"/><path class="pm1ax2bjn"/></g>`,
		"fallback": "biskit:close-circle",
	});
}

export default Component;
