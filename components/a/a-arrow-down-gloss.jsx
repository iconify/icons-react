import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/q/q07x5wg0s.css';
import '../../css/k/k25ar_b2t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="q07x5wg0s wm-k"/><path class="k25ar_b2t wm-a"/></g>`,
		"fallback": "withicons:a-arrow-down-gloss",
	});
}

export default Component;
