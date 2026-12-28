import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z10b_2x7r.css';
import '../../css/d/d5ibicl-x.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z10b_2x7r"/><path class="d5ibicl-x"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:gauge-ai",
	});
}

export default Component;
