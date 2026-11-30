import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mki6pob0z.css';
import '../../css/d/df-qf5b6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mki6pob0z"/><path class="df-qf5b6k"/></g>`,
		"fallback": "kubai-line:camera",
	});
}

export default Component;
