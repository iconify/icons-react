import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/exdmdy5qd.css';
import '../../css/m/mqq-rj39z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="exdmdy5qd"/><path class="mqq-rj39z"/></g>`,
		"fallback": "kubai-line:star-half",
	});
}

export default Component;
