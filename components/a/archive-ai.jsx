import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w24192btm.css';
import '../../css/y/y0vclzc5j.css';
import '../../css/n/n6giloudl.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w24192btm"/><path class="y0vclzc5j"/><path class="n6giloudl"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:archive-ai",
	});
}

export default Component;
