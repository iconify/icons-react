import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cku2tck5u.css';
import '../../css/x/xxb8wzt-k.css';
import '../../css/y/yz5bhj_5u.css';
import '../../css/l/lgu-s5bfi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cku2tck5u"/><path class="xxb8wzt-k"/><path class="yz5bhj_5u"/><path class="lgu-s5bfi"/></g>`,
		"fallback": "fmicon:monitor-twotone",
	});
}

export default Component;
