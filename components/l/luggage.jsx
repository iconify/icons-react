import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c1fx370qu.css';
import '../../css/n/nk2j5jygn.css';
import '../../css/v/vq-gugr8z.css';
import '../../css/h/h8uskbeph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c1fx370qu"/><path class="nk2j5jygn"/><path class="vq-gugr8z"/><path class="h8uskbeph"/></g>`,
		"fallback": "kubai-line:luggage",
	});
}

export default Component;
