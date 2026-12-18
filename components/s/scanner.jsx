import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p8eju5f9m.css';
import '../../css/v/vwa4nu4dh.css';
import '../../css/u/ukm3j_bdf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p8eju5f9m"/><path class="vwa4nu4dh"/><path class="ukm3j_bdf"/></g>`,
		"fallback": "kubai-line:scanner",
	});
}

export default Component;
