import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f2400uhqp.css';
import '../../css/u/ugc3onn0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f2400uhqp"/><path class="ugc3onn0i"/></g>`,
		"fallback": "kubai-line:arrow-left-to-line",
	});
}

export default Component;
