import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lbwn68bil.css';
import '../../css/w/w002iybxv.css';
import '../../css/c/cl_p_cb4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lbwn68bil"/><path class="w002iybxv"/><path class="cl_p_cb4k"/></g>`,
		"fallback": "fmicon:bookmark-broken",
	});
}

export default Component;
