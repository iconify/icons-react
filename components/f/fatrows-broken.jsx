import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wlk3f2bfb.css';
import '../../css/i/ihh9w1bds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wlk3f2bfb"/><path class="ihh9w1bds"/></g>`,
		"fallback": "fmicon:fatrows-broken",
	});
}

export default Component;
