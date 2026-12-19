import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v8_f5rsnl.css';
import '../../css/v/vfd1-slxa.css';
import '../../css/c/c86qej-yb.css';
import '../../css/k/kp216gbxc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v8_f5rsnl"/><path class="vfd1-slxa"/></g><path class="c86qej-yb"/><path class="kp216gbxc"/></g>`,
		"fallback": "fmicon:lamp-on-duotone",
	});
}

export default Component;
