import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z1t05pbjk.css';
import '../../css/f/fc0-pc8rg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z1t05pbjk"/><path class="fc0-pc8rg"/></g>`,
		"fallback": "kubai-line:skateboard",
	});
}

export default Component;
