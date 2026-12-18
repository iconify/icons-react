import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/slx535b5d.css';
import '../../css/k/kzq_n0bed.css';
import '../../css/h/hky_eotml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="slx535b5d"/><path class="kzq_n0bed"/><path class="hky_eotml"/></g>`,
		"fallback": "kubai-line:wind",
	});
}

export default Component;
