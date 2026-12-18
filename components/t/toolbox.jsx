import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i95wl6bkb.css';
import '../../css/o/oa8o2xs3y.css';
import '../../css/o/ocuedbb5b.css';
import '../../css/a/aehm00bmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="i95wl6bkb"/><path class="oa8o2xs3y"/><path class="ocuedbb5b"/><path class="aehm00bmi"/></g>`,
		"fallback": "kubai-line:toolbox",
	});
}

export default Component;
