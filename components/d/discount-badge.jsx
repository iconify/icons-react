import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/f/f3kq9cbwa.css';
import '../../css/h/heo64ib6p.css';
import '../../css/w/woyg1tegw.css';
import '../../css/z/zxn-7cw6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="f3kq9cbwa"/><path class="heo64ib6p"/><path class="woyg1tegw"/><path class="zxn-7cw6s"/></g>`,
		"fallback": "biskit:discount-badge",
	});
}

export default Component;
