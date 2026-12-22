import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iwu07-qsr.css';
import '../../css/r/r2z035b0k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="iwu07-qsr"/><path class="r2z035b0k"/></g>`,
		"fallback": "kubai-line:cloud-download",
	});
}

export default Component;
