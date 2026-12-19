import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vsezydqjd.css';
import '../../css/x/x6n26nbht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vsezydqjd"/><path class="x6n26nbht"/></g>`,
		"fallback": "fmicon:shapes-2-broken",
	});
}

export default Component;
