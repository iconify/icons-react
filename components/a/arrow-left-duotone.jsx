import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/bdx8adcds.css';
import '../../css/b/b2q765b5z.css';
import '../../css/t/t33yekrsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="bdx8adcds"/><path class="b2q765b5z"/></g><path class="t33yekrsy"/></g>`,
		"fallback": "fmicon:arrow-left-duotone",
	});
}

export default Component;
