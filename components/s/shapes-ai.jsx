import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nzuloqb_z.css';
import '../../css/j/j7in5c3jq.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nzuloqb_z"/><path class="j7in5c3jq"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:shapes-ai",
	});
}

export default Component;
