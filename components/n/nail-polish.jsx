import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mjsceqn7m.css';
import '../../css/p/pz42dccqe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mjsceqn7m"/><path class="pz42dccqe"/></g>`,
		"fallback": "kubai-line:nail-polish",
	});
}

export default Component;
