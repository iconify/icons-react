import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pqh0_cchy.css';
import '../../css/c/cp-e4ofzw.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pqh0_cchy"/><path class="cp-e4ofzw"/><path class="jpu8wybpy"/></g>`,
		"fallback": "kubai-line:megaphone-ai",
	});
}

export default Component;
