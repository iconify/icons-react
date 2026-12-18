import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tutbvwokj.css';
import '../../css/c/cfi4vnbth.css';
import '../../css/a/aijtng6vz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tutbvwokj"/><path class="cfi4vnbth"/><path class="aijtng6vz"/></g>`,
		"fallback": "kubai-line:phone-call",
	});
}

export default Component;
