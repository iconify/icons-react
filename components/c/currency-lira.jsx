import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kibynwtjz.css';
import '../../css/i/iimjh-buw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kibynwtjz"/><path class="iimjh-buw"/></g>`,
		"fallback": "kubai-line:currency-lira",
	});
}

export default Component;
