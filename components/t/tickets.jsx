import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rcglyybqg.css';
import '../../css/g/g6yjykbgw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rcglyybqg"/><path class="g6yjykbgw"/></g>`,
		"fallback": "kubai-line:tickets",
	});
}

export default Component;
