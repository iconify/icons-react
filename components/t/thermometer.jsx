import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eqzqm5ben.css';
import '../../css/o/okhb58fnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="eqzqm5ben"/><path class="okhb58fnb"/></g>`,
		"fallback": "kubai-line:thermometer",
	});
}

export default Component;
