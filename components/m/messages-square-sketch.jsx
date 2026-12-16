import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/t78rt9qrx.css';
import '../../css/h/hokat06kh.css';
import '../../css/x/xh_aj06ll.css';
import '../../css/g/gehs2bb_i.css';
import '../../css/a/anhz9cbht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="t78rt9qrx"/><path class="hokat06kh wm-k"/><path class="wm-a xh_aj06ll"/><path class="gehs2bb_i wm-k"/><path class="anhz9cbht wm-a"/></g>`,
		"fallback": "withicons:messages-square-sketch",
	});
}

export default Component;
