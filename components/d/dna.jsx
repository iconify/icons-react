import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/plyp23bwz.css';
import '../../css/h/hf2mj_f1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="plyp23bwz"/><path class="hf2mj_f1m"/></g>`,
		"fallback": "kubai-line:dna",
	});
}

export default Component;
