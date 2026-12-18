import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l4awccbnq.css';
import '../../css/b/b3s_d0b5y.css';
import '../../css/t/tgsnjqbnj.css';
import '../../css/j/jpdq7ob0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l4awccbnq"/><path class="b3s_d0b5y"/><path class="tgsnjqbnj"/><path class="jpdq7ob0y"/></g>`,
		"fallback": "kubai-line:orbit",
	});
}

export default Component;
