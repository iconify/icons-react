import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y3rw55b3o.css';
import '../../css/b/bekk79-kh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y3rw55b3o"/><path class="bekk79-kh"/></g>`,
		"fallback": "fmicon:toggle-off-circle-broken",
	});
}

export default Component;
