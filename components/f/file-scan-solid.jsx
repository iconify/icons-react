import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/r/r0bh0c4yf.css';
import '../../css/y/y6ca6kb2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="r0bh0c4yf"/><path class="wm-a y6ca6kb2p"/></g>`,
		"fallback": "withicons:file-scan-solid",
	});
}

export default Component;
