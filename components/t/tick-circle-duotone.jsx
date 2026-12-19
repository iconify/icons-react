import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/v/v415d-xvx.css';
import '../../css/f/fu6clbexy.css';
import '../../css/j/jzyjnkpot.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="v415d-xvx"/></g><path class="fu6clbexy"/><path class="jzyjnkpot"/></g>`,
		"fallback": "fmicon:tick-circle-duotone",
	});
}

export default Component;
