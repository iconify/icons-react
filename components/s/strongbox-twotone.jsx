import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/tqe9rbcvk.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/w/w3q4w6f5k.css';
import '../../css/g/g-4v_6b-p.css';
import '../../css/a/ac9us2vuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="tqe9rbcvk"/><g class="fj-6xh4wb"><path class="w3q4w6f5k"/><path class="g-4v_6b-p"/><path class="ac9us2vuu"/></g></g>`,
		"fallback": "fmicon:strongbox-twotone",
	});
}

export default Component;
