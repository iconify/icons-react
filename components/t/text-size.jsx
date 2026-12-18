import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sx35bzklc.css';
import '../../css/a/apt97vbwo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sx35bzklc"/><path class="apt97vbwo"/></g>`,
		"fallback": "kubai-line:text-size",
	});
}

export default Component;
