import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/y/y_1ryokgr.css';
import '../../css/a/avt9vybgw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wm-k y_1ryokgr"/><path class="avt9vybgw wm-a"/></g>`,
		"fallback": "withicons:dhak-gloss",
	});
}

export default Component;
