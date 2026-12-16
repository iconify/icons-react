import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/y9-ybhbss.css';
import '../../css/e/ebn_9qndr.css';
import '../../css/i/iyh5b9b-w.css';
import '../../css/n/njcyeeb2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k y9-ybhbss"/><path class="ebn_9qndr wm-a"/><path class="iyh5b9b-w wm-k"/><path class="njcyeeb2x wm-a"/></g>`,
		"fallback": "withicons:fishing-rod-sketch",
	});
}

export default Component;
