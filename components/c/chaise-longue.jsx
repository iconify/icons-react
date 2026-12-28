import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ude7ekbet.css';
import '../../css/k/k5sw1kb1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ude7ekbet"/><path class="k5sw1kb1w"/></g>`,
		"fallback": "kubai-line:chaise-longue",
	});
}

export default Component;
