import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rzvk6ibzx.css';
import '../../css/d/d40-x0b2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rzvk6ibzx"/><path class="d40-x0b2p"/></g>`,
		"fallback": "fmicon:toggle-on-circle-broken",
	});
}

export default Component;
