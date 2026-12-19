import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gldh0u24r.css';
import '../../css/c/c3n-hjbow.css';
import '../../css/w/wc3z7acny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gldh0u24r"/><path class="c3n-hjbow"/><path class="wc3z7acny"/></g>`,
		"fallback": "fmicon:security-time-twotone",
	});
}

export default Component;
