import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/smimb8itv.css';
import '../../css/r/r4m9xvpxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="smimb8itv"/><path class="r4m9xvpxp"/></g>`,
		"fallback": "biskit:mail",
	});
}

export default Component;
