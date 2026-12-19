import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lm76fpb1n.css';
import '../../css/u/uskb92bsy.css';
import '../../css/g/g_t1v2brr.css';
import '../../css/w/whainbbuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lm76fpb1n"/><path class="uskb92bsy"/><path class="g_t1v2brr"/><path class="whainbbuj"/></g>`,
		"fallback": "fmicon:profile-delete",
	});
}

export default Component;
