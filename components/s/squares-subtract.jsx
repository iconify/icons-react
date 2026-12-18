import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/br-2ip0vx.css';
import '../../css/l/li9s2_tsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="br-2ip0vx"/><path class="li9s2_tsc"/></g>`,
		"fallback": "kubai-line:squares-subtract",
	});
}

export default Component;
