import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/odzswyzql.css';
import '../../css/d/d31tajs6u.css';
import '../../css/f/fhdzjib-j.css';
import '../../css/g/ghdhc9bxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="odzswyzql"/><path class="d31tajs6u"/><path class="fhdzjib-j"/></g><path class="ghdhc9bxy"/></g>`,
		"fallback": "fmicon:timer-duotone",
	});
}

export default Component;
