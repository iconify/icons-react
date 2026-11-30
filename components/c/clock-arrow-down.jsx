import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e796pmb5z.css';
import '../../css/a/ad03o1t6o.css';
import '../../css/j/j8ivzdbyv.css';
import '../../css/k/kb0gfubmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="e796pmb5z"/><path class="ad03o1t6o"/><path class="j8ivzdbyv"/><path class="kb0gfubmh"/></g>`,
		"fallback": "kubai-line:clock-arrow-down",
	});
}

export default Component;
