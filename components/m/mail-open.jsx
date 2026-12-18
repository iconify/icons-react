import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/ftba6pbnl.css';
import '../../css/p/pdcr_s2gz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ftba6pbnl"/><path class="pdcr_s2gz"/></g>`,
		"fallback": "kubai-line:mail-open",
	});
}

export default Component;
