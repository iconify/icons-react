import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j-0y8eb4r.css';
import '../../css/i/i-azmlbjj.css';
import '../../css/s/se3b2-dvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j-0y8eb4r"/><path class="i-azmlbjj"/><path class="se3b2-dvl"/></g>`,
		"fallback": "kubai-line:cable-car",
	});
}

export default Component;
