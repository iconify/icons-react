import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/swi8rgbuv.css';
import '../../css/o/o4z88li8j.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="swi8rgbuv"/><path class="o4z88li8j"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:reply-ai",
	});
}

export default Component;
