import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/v/vj1r7xbfs.css';
import '../../css/h/h2l_cwblu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="vj1r7xbfs wm-k"/><path class="h2l_cwblu wm-a"/></g>`,
		"fallback": "withicons:sun-snow-gloss",
	});
}

export default Component;
