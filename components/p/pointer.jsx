import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r9uu0xl9o.css';
import '../../css/e/es6p2t_wo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r9uu0xl9o"/><path class="es6p2t_wo"/></g>`,
		"fallback": "kubai-line:pointer",
	});
}

export default Component;
