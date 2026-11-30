import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uf2xhvb4d.css';
import '../../css/r/rzrs7kbmv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uf2xhvb4d"/><path class="rzrs7kbmv"/></g>`,
		"fallback": "kubai-line:heading-3",
	});
}

export default Component;
