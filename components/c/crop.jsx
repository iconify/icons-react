import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z1jfbbbin.css';
import '../../css/b/bzo_d9c7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z1jfbbbin"/><path class="bzo_d9c7g"/></g>`,
		"fallback": "kubai-line:crop",
	});
}

export default Component;
