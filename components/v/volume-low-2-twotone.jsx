import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/l/lwnn0kbti.css';
import '../../css/d/dpyvrqb-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="lwnn0kbti"/><path class="dpyvrqb-b"/></g>`,
		"fallback": "fmicon:volume-low-2-twotone",
	});
}

export default Component;
