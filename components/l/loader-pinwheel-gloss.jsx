import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/y/y9teajboj.css';
import '../../css/i/idiigub9s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wm-k y9teajboj"/><path class="idiigub9s wm-k"/></g>`,
		"fallback": "withicons:loader-pinwheel-gloss",
	});
}

export default Component;
