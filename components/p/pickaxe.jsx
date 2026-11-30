import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d0_6v-bop.css';
import '../../css/o/ors118bax.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d0_6v-bop"/><path class="ors118bax"/></g>`,
		"fallback": "kubai-line:pickaxe",
	});
}

export default Component;
