import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wgkyi2b3y.css';
import '../../css/t/tmk68tkeb.css';
import '../../css/w/w7xvvbv8l.css';
import '../../css/s/snpzmv6mr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wgkyi2b3y"/><path class="tmk68tkeb"/><path class="w7xvvbv8l"/><path class="snpzmv6mr"/></g>`,
		"fallback": "fmicon:align-bottom-broken",
	});
}

export default Component;
