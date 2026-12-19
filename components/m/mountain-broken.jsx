import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkxc36zyl.css';
import '../../css/y/y9manv-tk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path pathLength="100" class="bkxc36zyl"/><path class="y9manv-tk"/></g>`,
		"fallback": "fmicon:mountain-broken",
	});
}

export default Component;
