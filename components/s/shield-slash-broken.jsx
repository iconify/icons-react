import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wyr_znblg.css';
import '../../css/c/cui936wny.css';
import '../../css/q/q1d2yhrin.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wyr_znblg"/><path class="cui936wny"/><path class="q1d2yhrin"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:shield-slash-broken",
	});
}

export default Component;
