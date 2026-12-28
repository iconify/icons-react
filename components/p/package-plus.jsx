import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iaydlbwez.css';
import '../../css/e/e43wd0-ub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="iaydlbwez"/><path class="e43wd0-ub"/></g>`,
		"fallback": "vadivam:package-plus",
	});
}

export default Component;
