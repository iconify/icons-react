import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jpn8--ins.css';
import '../../css/p/p6v8pwbas.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jpn8--ins"/><path class="p6v8pwbas"/></g>`,
		"fallback": "fmicon:component-duotone",
	});
}

export default Component;
