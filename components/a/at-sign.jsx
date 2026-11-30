import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fedcplz7w.css';
import '../../css/f/f8kuiinud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fedcplz7w"/><path class="f8kuiinud"/></g>`,
		"fallback": "kubai-line:at-sign",
	});
}

export default Component;
