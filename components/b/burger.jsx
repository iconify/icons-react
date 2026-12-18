import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/u/ux8740box.css';
import '../../css/x/x5ctzibyz.css';
import '../../css/j/j6ugchbbv.css';
import '../../css/p/pm7ak9byz.css';
import '../../css/w/wm2bsx6ci.css';
import '../../css/m/m7r2a90ud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="ux8740box"/><path class="x5ctzibyz"/><path class="j6ugchbbv"/><path class="pm7ak9byz"/><path class="wm2bsx6ci"/><path class="m7r2a90ud"/></g>`,
		"fallback": "biskit:burger",
	});
}

export default Component;
