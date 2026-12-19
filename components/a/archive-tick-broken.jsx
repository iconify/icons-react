import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hy7tis9nh.css';
import '../../css/x/xfgdljd8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hy7tis9nh"/><path class="xfgdljd8u"/></g>`,
		"fallback": "fmicon:archive-tick-broken",
	});
}

export default Component;
