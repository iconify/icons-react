import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/g0hwxsbbm.css';
import '../../css/n/nk2vu_ber.css';
import '../../css/i/iwd_enw4w.css';
import '../../css/a/agjngnajo.css';
import '../../css/l/lfz-vwbkc.css';
import '../../css/y/ylcgmyb8s.css';
import '../../css/t/tv3dms0my.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="g0hwxsbbm"/><path class="nk2vu_ber wm-k"/><path class="iwd_enw4w wm-a"/><path class="agjngnajo wm-s"/><path class="lfz-vwbkc wm-k"/><path class="wm-a ylcgmyb8s"/><path class="tv3dms0my wm-s"/></g>`,
		"fallback": "withicons:printer-check-sketch",
	});
}

export default Component;
