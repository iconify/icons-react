import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t-mt2if_q.css';
import '../../css/b/bun4yuuet.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t-mt2if_q wm-k"/><path class="bun4yuuet wm-a"/></g>`,
		"fallback": "withicons:lamp-ceiling",
	});
}

export default Component;
