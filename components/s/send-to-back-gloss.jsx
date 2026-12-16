import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/i/iml_m9bre.css';
import '../../css/l/l6tabbb8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="iml_m9bre wm-k"/><path class="l6tabbb8t wm-k"/></g>`,
		"fallback": "withicons:send-to-back-gloss",
	});
}

export default Component;
