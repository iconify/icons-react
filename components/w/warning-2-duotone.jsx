import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/jd86sun9z.css';
import '../../css/n/nphye9j3p.css';
import '../../css/x/xmcbcbbmh.css';
import '../../css/n/nse7qb04a.css';
import '../../css/j/jpkjap6tw.css';
import '../../css/r/rm160k7ow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="jd86sun9z"/><path class="nphye9j3p"/><path class="xmcbcbbmh"/></g><path class="nse7qb04a"/><path class="jpkjap6tw"/><path class="rm160k7ow"/></g>`,
		"fallback": "fmicon:warning-2-duotone",
	});
}

export default Component;
