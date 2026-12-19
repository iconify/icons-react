import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/y/y32g88bbd.css';
import '../../css/w/w9owgzbwu.css';
import '../../css/d/dtkgabbsw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="y32g88bbd"/></g><path class="w9owgzbwu"/><path class="dtkgabbsw"/></g>`,
		"fallback": "fmicon:clock-time-duotone",
	});
}

export default Component;
