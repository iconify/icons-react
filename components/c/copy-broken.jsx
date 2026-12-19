import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gahxb9xfu.css';
import '../../css/y/y7_gd5afv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gahxb9xfu"/><path class="y7_gd5afv"/></g>`,
		"fallback": "fmicon:copy-broken",
	});
}

export default Component;
