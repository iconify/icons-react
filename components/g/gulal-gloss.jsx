import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/a/a8feh_b6m.css';
import '../../css/k/kgzu430_b.css';
import '../../css/s/skd224u1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="a8feh_b6m wm-k"/><path class="kgzu430_b wm-a"/><path class="skd224u1i wm-s"/></g>`,
		"fallback": "withicons:gulal-gloss",
	});
}

export default Component;
