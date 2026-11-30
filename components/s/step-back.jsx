import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cx0b2pbqa.css';
import '../../css/m/mv-nfui3j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cx0b2pbqa"/><path class="mv-nfui3j"/></g>`,
		"fallback": "kubai-line:step-back",
	});
}

export default Component;
