import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hqa_f3wrw.css';
import '../../css/k/kmtts0nrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="hqa_f3wrw"/><path class="kmtts0nrr"/></g>`,
		"fallback": "kubai-line:person-walking",
	});
}

export default Component;
