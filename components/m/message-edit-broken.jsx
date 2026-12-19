import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p1dxnpbmk.css';
import '../../css/i/i-z8p5bcr.css';
import '../../css/r/rpb8_6bzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p1dxnpbmk"/><path class="i-z8p5bcr"/><path class="rpb8_6bzw"/></g>`,
		"fallback": "fmicon:message-edit-broken",
	});
}

export default Component;
