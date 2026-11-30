import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/slnv2zbxv.css';
import '../../css/v/vqkhwx8-h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="slnv2zbxv"/><path class="vqkhwx8-h"/></g>`,
		"fallback": "kubai-line:spell-check",
	});
}

export default Component;
