import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/sst8eybyh.css';
import '../../css/y/y36au9biz.css';
import '../../css/r/re1_3vb8n.css';
import '../../css/n/ntlk_kfse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="sst8eybyh"/><path class="wm-k y36au9biz"/><path class="re1_3vb8n wm-k"/><path class="ntlk_kfse wm-a"/></g>`,
		"fallback": "withicons:message-square-more-sketch",
	});
}

export default Component;
