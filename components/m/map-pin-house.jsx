import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j93eh8bkd.css';
import '../../css/l/lpvuicqnl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j93eh8bkd"/><path class="lpvuicqnl"/></g>`,
		"fallback": "kubai-line:map-pin-house",
	});
}

export default Component;
