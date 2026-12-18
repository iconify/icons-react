import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yvgc87t_m.css';
import '../../css/j/jwvsqubtp.css';
import '../../css/f/f9rqf6b5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yvgc87t_m"/><path class="jwvsqubtp"/><path class="f9rqf6b5o"/></g>`,
		"fallback": "kubai-line:user-shield",
	});
}

export default Component;
