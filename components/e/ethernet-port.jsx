import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rdw6v7e1j.css';
import '../../css/u/uma44lb7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rdw6v7e1j"/><path class="uma44lb7v"/></g>`,
		"fallback": "kubai-line:ethernet-port",
	});
}

export default Component;
