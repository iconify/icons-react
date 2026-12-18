import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pfi6c088l.css';
import '../../css/i/ixw6mxbtv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pfi6c088l"/><path class="ixw6mxbtv"/></g>`,
		"fallback": "kubai-line:brackets",
	});
}

export default Component;
