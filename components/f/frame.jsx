import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kniavfsth.css';
import '../../css/g/gsn_rabla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kniavfsth"/><path class="gsn_rabla"/></g>`,
		"fallback": "kubai-line:frame",
	});
}

export default Component;
