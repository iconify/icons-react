import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/u/u8o6zacqt.css';
import '../../css/b/b49_igbmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="u8o6zacqt wm-k"/><path class="b49_igbmb wm-s"/></g>`,
		"fallback": "withicons:cauldron-gloss",
	});
}

export default Component;
