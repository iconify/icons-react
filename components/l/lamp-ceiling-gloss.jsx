import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/x/x_lzdxb6c.css';
import '../../css/d/d_5wd14aq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wm-k x_lzdxb6c"/><path class="d_5wd14aq wm-a"/></g>`,
		"fallback": "withicons:lamp-ceiling-gloss",
	});
}

export default Component;
