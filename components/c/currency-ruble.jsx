import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gc96wlq-z.css';
import '../../css/l/l4wr17bmg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gc96wlq-z"/><path class="l4wr17bmg"/></g>`,
		"fallback": "kubai-line:currency-ruble",
	});
}

export default Component;
