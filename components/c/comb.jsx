import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hdyk5kbod.css';
import '../../css/h/hzfo5hz8o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hdyk5kbod"/><path class="hzfo5hz8o"/></g>`,
		"fallback": "kubai-line:comb",
	});
}

export default Component;
