import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m0g2xhbzo.css';
import '../../css/n/n21pkqb_i.css';
import '../../css/e/ehcgcp95j.css';
import '../../css/f/f4e--y-zn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m0g2xhbzo"/><path class="n21pkqb_i"/><path class="ehcgcp95j"/><path class="f4e--y-zn"/></g>`,
		"fallback": "kubai-line:align-vertical-distribute-center",
	});
}

export default Component;
