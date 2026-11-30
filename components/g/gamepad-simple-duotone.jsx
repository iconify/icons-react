import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z2cu1n7fz.css';
import '../../css/r/r5b871h8h.css';
import '../../css/t/tp5hmofww.css';
import '../../css/t/tz-zppvqs.css';
import '../../css/s/ssn61fpfe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z2cu1n7fz"/><path class="r5b871h8h"/><path class="tp5hmofww"/><path class="tz-zppvqs"/><path class="ssn61fpfe"/><path class="z2cu1n7fz"/></g>`,
		"fallback": "kineticons:gamepad-simple-duotone",
	});
}

export default Component;
