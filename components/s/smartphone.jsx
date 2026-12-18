import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x7oens0_p.css';
import '../../css/v/v0-tkrb9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x7oens0_p"/><path class="v0-tkrb9g"/></g>`,
		"fallback": "kubai-line:smartphone",
	});
}

export default Component;
