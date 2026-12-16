import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/i-pns0bnm.css';
import '../../css/z/zlke4bbod.css';
import '../../css/e/eaipqjtzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="i-pns0bnm"/><path class="wm-k zlke4bbod"/><path class="eaipqjtzd wm-a"/></g>`,
		"fallback": "withicons:file-badge-sketch",
	});
}

export default Component;
