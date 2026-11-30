import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e_sya1h8x.css';
import '../../css/k/kg1czi0gs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="e_sya1h8x"/><path class="kg1czi0gs"/></g>`,
		"fallback": "kubai-line:maximize",
	});
}

export default Component;
