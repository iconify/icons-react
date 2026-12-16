import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/t/tyjqhpbsl.css';
import '../../css/e/eolq38y_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="tyjqhpbsl wm-k"/><path class="eolq38y_p wm-s"/></g>`,
		"fallback": "withicons:monitor-play-gloss",
	});
}

export default Component;
