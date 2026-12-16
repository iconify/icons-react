import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/c/ci8ttjb6c.css';
import '../../css/t/t4udl2v3g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="ci8ttjb6c wm-k"/><path class="t4udl2v3g wm-a"/></g>`,
		"fallback": "withicons:toggle-right-gloss",
	});
}

export default Component;
