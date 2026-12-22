import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qol_ifbcr.css';
import '../../css/y/ysi6d-b5t.css';
import '../../css/j/jjxkncb2m.css';
import '../../css/m/mets16ziu.css';
import '../../css/u/uuatnzb2k.css';
import '../../css/m/mt4nylohm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qol_ifbcr"/><path class="ysi6d-b5t"/><path class="jjxkncb2m"/><path class="mets16ziu"/><path class="uuatnzb2k"/><path class="mt4nylohm"/></g>`,
		"fallback": "matita:calendar-x",
	});
}

export default Component;
