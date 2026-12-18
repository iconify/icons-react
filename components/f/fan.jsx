import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t0y-nb6gx.css';
import '../../css/e/efr-6hb8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t0y-nb6gx"/><path class="efr-6hb8a"/></g>`,
		"fallback": "kubai-line:fan",
	});
}

export default Component;
