import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lve9hubbw.css';
import '../../css/n/n10_o8bqc.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/s/s3vu9lbcs.css';
import '../../css/a/ai66_pb8h.css';
import '../../css/p/p0l_pybrh.css';
import '../../css/s/s6snqwbmn.css';
import '../../css/v/vhnixbbfz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lve9hubbw"/><path class="n10_o8bqc"/><path class="p5yhjj79m"/><path class="s3vu9lbcs"/></g><path class="ai66_pb8h"/><path class="p0l_pybrh"/><path class="s6snqwbmn"/><path class="vhnixbbfz"/></g>`,
		"fallback": "fmicon:textalign-center-duotone",
	});
}

export default Component;
