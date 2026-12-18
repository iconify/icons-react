import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zi8_njb1x.css';
import '../../css/o/ooohjqdai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zi8_njb1x"/><path class="ooohjqdai"/></g>`,
		"fallback": "kubai-line:flag-triangle-right",
	});
}

export default Component;
