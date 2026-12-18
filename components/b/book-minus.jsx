import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rljniybud.css';
import '../../css/b/bur_ksbuz.css';
import '../../css/d/d79wdv-nn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rljniybud"/><path class="bur_ksbuz"/><path class="d79wdv-nn"/></g>`,
		"fallback": "kubai-line:book-minus",
	});
}

export default Component;
