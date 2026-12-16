import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/i_ckwjjpd.css';
import '../../css/r/r2a14bb_k.css';
import '../../css/b/bzdzmhb8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="i_ckwjjpd wm-a"/><path class="r2a14bb_k wm-k"/><path class="bzdzmhb8n wm-a"/></g>`,
		"fallback": "withicons:tv-minimal-sketch",
	});
}

export default Component;
