import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/r5saqfbaq.css';
import '../../css/j/jdtmqhlpq.css';
import '../../css/w/w2u64abph.css';
import '../../css/z/zfbcmyb6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="r5saqfbaq wm-k"/><path class="jdtmqhlpq wm-a"/><path class="w2u64abph wm-k"/><path class="wm-a zfbcmyb6h"/></g>`,
		"fallback": "withicons:drafting-compass-sketch",
	});
}

export default Component;
