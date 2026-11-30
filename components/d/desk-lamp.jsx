import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zazra-ber.css';
import '../../css/q/qjji8l0gi.css';
import '../../css/s/se9zr0hof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zazra-ber"/><path class="qjji8l0gi"/><path class="se9zr0hof"/></g>`,
		"fallback": "kubai-line:desk-lamp",
	});
}

export default Component;
