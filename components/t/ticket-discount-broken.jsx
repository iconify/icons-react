import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xa1op-4mn.css';
import '../../css/m/mtc-yljgr.css';
import '../../css/x/xf9isfb7k.css';
import '../../css/g/g-0tpo9rk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xa1op-4mn"/><path class="mtc-yljgr"/><path class="xf9isfb7k"/><path class="g-0tpo9rk"/></g>`,
		"fallback": "fmicon:ticket-discount-broken",
	});
}

export default Component;
