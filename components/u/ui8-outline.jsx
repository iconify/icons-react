import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fhqosm2um.css';
import '../../css/w/wxjc23zef.css';
import '../../css/n/nkrnsby2v.css';
import '../../css/z/ze8e2f71u.css';
import '../../css/o/ogdifhpna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fhqosm2um"/><path class="wxjc23zef"/><path class="nkrnsby2v"/><path class="ze8e2f71u"/><path class="ogdifhpna"/></g>`,
		"fallback": "fmicon:ui8-outline",
	});
}

export default Component;
