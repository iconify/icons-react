import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dlifpz71p.css';
import '../../css/j/j6du-eb5e.css';
import '../../css/j/j8ha16b4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dlifpz71p"/><path class="j6du-eb5e"/><path class="j8ha16b4x"/></g>`,
		"fallback": "kubai-line:atm",
	});
}

export default Component;
