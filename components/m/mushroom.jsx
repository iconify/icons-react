import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lr1vglbsq.css';
import '../../css/y/ynfos9bjt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lr1vglbsq"/><path class="ynfos9bjt"/></g>`,
		"fallback": "kubai-line:mushroom",
	});
}

export default Component;
