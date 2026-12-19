import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/si0wklb8o.css';
import '../../css/g/guvhqpbuj.css';
import '../../css/z/zmlzw0nov.css';
import '../../css/u/uj63uzwoy.css';
import '../../css/n/nm1_2mb-u.css';
import '../../css/s/simo7yjfs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="si0wklb8o"/><path class="guvhqpbuj"/><path class="zmlzw0nov"/></g><path class="uj63uzwoy"/><path class="nm1_2mb-u"/><path class="simo7yjfs"/></g>`,
		"fallback": "fmicon:speedometer-duotone",
	});
}

export default Component;
