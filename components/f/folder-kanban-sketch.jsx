import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/tphtribzx.css';
import '../../css/a/am9rhiblc.css';
import '../../css/d/dnv_lbmxg.css';
import '../../css/o/ob6pd_r6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="tphtribzx"/><path class="am9rhiblc wm-a"/><path class="dnv_lbmxg wm-k"/><path class="ob6pd_r6t wm-a"/></g>`,
		"fallback": "withicons:folder-kanban-sketch",
	});
}

export default Component;
