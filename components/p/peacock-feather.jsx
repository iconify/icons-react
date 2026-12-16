import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/exwrc0-ch.css';
import '../../css/w/w0aia4b-s.css';
import '../../css/g/g1_e0rb_b.css';
import '../../css/y/ybh7hac_c.css';
import '../../css/j/j0jwhac9u.css';
import '../../css/l/l_8sfx65y.css';
import '../../css/v/v89pp-iqp.css';
import '../../css/h/hjgk0qazn.css';
import '../../css/s/ssyfep97t.css';
import '../../css/l/llng7bcir.css';
import '../../css/n/nuu4i2bgi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="exwrc0-ch"><path class="w0aia4b-s wm-shadow"/><path class="g1_e0rb_b wm-shadow"/><path class="wm-shadow ybh7hac_c"/><path class="j0jwhac9u wm-shadow"/><path class="l_8sfx65y wm-shadow"/><path class="v89pp-iqp wm-k"/><path class="hjgk0qazn wm-k"/><path class="ssyfep97t wm-k"/><circle class="llng7bcir wm-a"/><circle class="nuu4i2bgi wm-a"/></g>`,
		"fallback": "withicons-brutal:peacock-feather",
	});
}

export default Component;
