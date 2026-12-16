import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/s/syb2v-bjv.css';
import '../../css/h/hr4cm74cg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="syb2v-bjv wm-k"/><path class="hr4cm74cg wm-a"/></g>`,
		"fallback": "withicons:printer-check-gloss",
	});
}

export default Component;
