import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tufvi6_dp.css';
import '../../css/i/i40r2tb8q.css';
import '../../css/r/rvv506-nr.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<linearGradient id="SVGXQgU6wSy" x1="39.2" x2="463.6" y1="83" y2="429" gradientUnits="userSpaceOnUse"><stop offset="0" class="tufvi6_dp"/><stop offset="1" class="i40r2tb8q"/></linearGradient><path fill="url(#SVGXQgU6wSy)" class="rvv506-nr"/>`,
		"fallback": "selfhst:tanium-atlas",
	});
}

export default Component;
