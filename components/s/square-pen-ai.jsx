import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cr31qcdwi.css';
import '../../css/u/ujv4d_bzz.css';
import '../../css/a/azq61t85d.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cr31qcdwi"/><path class="ujv4d_bzz"/><path class="azq61t85d"/><path class="jpu8wybpy"/></g>`,
		"fallback": "kubai-line:square-pen-ai",
	});
}

export default Component;
