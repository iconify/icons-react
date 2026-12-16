import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/x/xw2ao3bpj.css';
import '../../css/x/x3x59563c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wm-k xw2ao3bpj"/><path class="wm-a x3x59563c"/></g>`,
		"fallback": "withicons:mithai-box-gloss",
	});
}

export default Component;
