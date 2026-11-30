import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u-s4lacer.css';
import '../../css/i/idqa1nhhn.css';
import '../../css/d/df7629bxs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="u-s4lacer"/><path class="idqa1nhhn"/><path class="df7629bxs"/></g>`,
		"fallback": "kubai-line:lasso",
	});
}

export default Component;
