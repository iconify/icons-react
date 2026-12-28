import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wnbradbbd.css';
import '../../css/k/kxdazcbii.css';
import '../../css/b/ba25kp92g.css';
import '../../css/z/zlgt8wbrn.css';
import '../../css/o/obkkop0wz.css';
import '../../css/f/fi-u_vqxp.css';
import '../../css/s/scl0ygb-n.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wnbradbbd"/><path class="kxdazcbii"/><path class="ba25kp92g"/><path class="zlgt8wbrn"/><path class="obkkop0wz"/><path class="fi-u_vqxp"/><path class="scl0ygb-n"/>`,
		"fallback": "flag:pr-1x1",
	});
}

export default Component;
