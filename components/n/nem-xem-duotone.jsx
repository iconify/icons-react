import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dp7dhnmma.css';
import '../../css/w/wbb4xqb1c.css';
import '../../css/q/q8azp9l6i.css';
import '../../css/j/jbbrkobez.css';
import '../../css/j/jy-gnmrzz.css';
import '../../css/q/qt238k4fe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dp7dhnmma"/><path class="wbb4xqb1c"/><path class="q8azp9l6i"/></g><path class="jbbrkobez"/><path class="jy-gnmrzz"/><path class="qt238k4fe"/></g>`,
		"fallback": "fmicon:nem-xem-duotone",
	});
}

export default Component;
