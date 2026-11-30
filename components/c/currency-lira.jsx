import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vyr5b9bez.css';
import '../../css/k/kh9tsjx-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vyr5b9bez"/><path class="kh9tsjx-e"/></g>`,
		"fallback": "kubai-line:currency-lira",
	});
}

export default Component;
