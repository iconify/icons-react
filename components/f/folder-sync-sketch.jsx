import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qkx69l48y.css';
import '../../css/l/l9yi2vbdz.css';
import '../../css/k/kx584pbfu.css';
import '../../css/m/mggfrm65c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="qkx69l48y"/><path class="l9yi2vbdz wm-a"/><path class="kx584pbfu wm-k"/><path class="mggfrm65c wm-a"/></g>`,
		"fallback": "withicons:folder-sync-sketch",
	});
}

export default Component;
