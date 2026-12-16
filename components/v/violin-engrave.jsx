import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qxi2fibfn.css';
import '../../css/k/kbd_h8bfk.css';
import '../../css/l/l4ll90bxs.css';
import '../../css/t/tw63fvbkj.css';
import '../../css/z/z6fv01byo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="qxi2fibfn wm-k"/><path class="kbd_h8bfk wm-a"/><path class="l4ll90bxs wm-shadow"/><path class="tw63fvbkj wm-k"/><path class="wm-a z6fv01byo"/></g>`,
		"fallback": "withicons:violin-engrave",
	});
}

export default Component;
