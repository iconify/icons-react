import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yt5a-vfyk.css';
import '../../css/r/rukuhxbsy.css';
import '../../css/m/m5izxujgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yt5a-vfyk"/><path class="rukuhxbsy"/><path class="m5izxujgs"/></g>`,
		"fallback": "fmicon:frame-broken",
	});
}

export default Component;
