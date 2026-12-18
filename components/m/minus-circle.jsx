import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tokx6ighc.css';
import '../../css/p/pm1ax2bjn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tokx6ighc"/><path class="pm1ax2bjn"/></g>`,
		"fallback": "biskit:minus-circle",
	});
}

export default Component;
