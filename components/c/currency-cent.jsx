import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ujz--39_n.css';
import '../../css/x/x1f4lc3zb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ujz--39_n"/><path class="x1f4lc3zb"/></g>`,
		"fallback": "kubai-line:currency-cent",
	});
}

export default Component;
