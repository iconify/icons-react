import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/e6-g3fbki.css';
import '../../css/i/i125ewlen.css';
import '../../css/r/r1_xg-bhv.css';
import '../../css/g/g0xvefbgs.css';
import '../../css/u/u4hb6juai.css';
import '../../css/o/o73y52-xb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="e6-g3fbki"/><path class="i125ewlen"/><path class="r1_xg-bhv"/></g><path class="g0xvefbgs"/><path class="u4hb6juai"/><path class="o73y52-xb"/></g>`,
		"fallback": "fmicon:speaker-duotone",
	});
}

export default Component;
