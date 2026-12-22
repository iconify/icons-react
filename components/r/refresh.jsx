import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x5_cblisa.css';
import '../../css/l/lrkj3b5ac.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x5_cblisa"/><path class="lrkj3b5ac"/></g>`,
		"fallback": "struq:refresh",
	});
}

export default Component;
