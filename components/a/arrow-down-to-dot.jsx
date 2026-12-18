import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/ro8cocc-i.css';
import '../../css/e/ekdj4ytxl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ro8cocc-i"/><path class="ekdj4ytxl"/></g>`,
		"fallback": "kubai-line:arrow-down-to-dot",
	});
}

export default Component;
