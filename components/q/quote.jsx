import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pjngxc4-k.css';
import '../../css/h/hvdc9sziu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pjngxc4-k"/><path class="hvdc9sziu"/></g>`,
		"fallback": "kubai-line:quote",
	});
}

export default Component;
