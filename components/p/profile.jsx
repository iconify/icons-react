import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_t1v2brr.css';
import '../../css/p/plvhddc2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g_t1v2brr"/><path class="plvhddc2j"/></g>`,
		"fallback": "fmicon:profile",
	});
}

export default Component;
