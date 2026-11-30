import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cu7smv4ue.css';
import '../../css/t/tvgqxhb1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cu7smv4ue"/><path class="tvgqxhb1g"/></g>`,
		"fallback": "kubai-line:volleyball",
	});
}

export default Component;
