import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/etpvgefuo.css';
import '../../css/c/ccje4domw.css';
import '../../css/c/c48ahdn6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="etpvgefuo"/><path class="ccje4domw"/><path class="c48ahdn6d"/></g>`,
		"fallback": "kubai-line:dishwasher",
	});
}

export default Component;
