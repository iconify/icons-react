import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/d/deyy2rbnw.css';
import '../../css/m/m8j97wbqc.css';
import '../../css/z/z7p4x7h9s.css';
import '../../css/e/esxpozbqc.css';
import '../../css/z/zkt1d1gfk.css';
import '../../css/f/ffjmppbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="deyy2rbnw"/><path class="m8j97wbqc wm-shine"/><path class="wm-k z7p4x7h9s"/><path class="esxpozbqc wm-a"/><path class="wm-s zkt1d1gfk"/><path class="ffjmppbay wm-deco"/></g>`,
		"fallback": "withicons-kawaii:pichkari",
	});
}

export default Component;
