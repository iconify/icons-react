import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/pt7d-ab6g.css';
import '../../css/y/yv2hw1b-i.css';
import '../../css/s/syvq9ibwu.css';
import '../../css/o/ofurc1b8p.css';
import '../../css/y/yy6uo371j.css';
import '../../css/n/nj5_1jday.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="pt7d-ab6g"/><path class="yv2hw1b-i"/><path class="syvq9ibwu"/></g><path class="ofurc1b8p"/><path class="yy6uo371j"/><path class="nj5_1jday"/></g>`,
		"fallback": "fmicon:star-slash-duotone",
	});
}

export default Component;
