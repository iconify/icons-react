import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/vf59yndvs.css';
import '../../css/q/qkqz0mb_h.css';
import '../../css/a/aucfbjbvu.css';
import '../../css/s/sjxhxkbdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="vf59yndvs wm-shadow"/><path class="qkqz0mb_h wm-shadow"/><path class="aucfbjbvu"/><path class="sjxhxkbdx"/></g>`,
		"fallback": "withicons-brutal:move-diagonal",
	});
}

export default Component;
