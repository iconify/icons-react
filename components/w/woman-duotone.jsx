import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/n9pwyf81j.css';
import '../../css/d/dio35_bes.css';
import '../../css/v/vc_c3tump.css';
import '../../css/n/nk72yr81a.css';
import '../../css/l/lrqljhbiu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="n9pwyf81j"/><path class="dio35_bes"/></g><path class="vc_c3tump"/><path class="nk72yr81a"/><path class="lrqljhbiu"/></g>`,
		"fallback": "fmicon:woman-duotone",
	});
}

export default Component;
