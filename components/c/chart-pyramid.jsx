import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/igayky8mm.css';
import '../../css/h/homd8fbzl.css';
import '../../css/h/h_l0yz10z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="igayky8mm"/><path class="homd8fbzl"/><path class="h_l0yz10z"/></g>`,
		"fallback": "kubai-line:chart-pyramid",
	});
}

export default Component;
