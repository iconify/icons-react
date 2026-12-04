import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bi12bsetm.css';
import '../../css/b/bwmb-18ir.css';
import '../../css/c/cq8ecy7ue.css';
import '../../css/h/h455-_b3h.css';

const viewBox = {"width":135,"height":31};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="bi12bsetm"><path class="bwmb-18ir"/><path class="cq8ecy7ue"/><path class="h455-_b3h"/></g>`,
		"fallback": "thesvg-color:maersk",
	});
}

export default Component;
