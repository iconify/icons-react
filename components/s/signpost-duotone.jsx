import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/jj3ltbbfk.css';
import '../../css/j/j-ubu5xen.css';
import '../../css/h/hflg3xbwb.css';
import '../../css/h/ha920faea.css';
import '../../css/i/i6t_3_jop.css';
import '../../css/p/p2wpmwdcs.css';
import '../../css/s/sg8b3sgpp.css';
import '../../css/h/hzuf5dbpb.css';
import '../../css/r/r5f6hxbje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="jj3ltbbfk"/><path class="j-ubu5xen"/><path class="hflg3xbwb"/><path class="ha920faea"/></g><path class="i6t_3_jop"/><path class="p2wpmwdcs"/><path class="sg8b3sgpp"/><path class="hzuf5dbpb"/><path class="r5f6hxbje"/></g>`,
		"fallback": "fmicon:signpost-duotone",
	});
}

export default Component;
