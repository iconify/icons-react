import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v8_f5rsnl.css';
import '../../css/v/vfd1-slxa.css';
import '../../css/h/hezi9-12d.css';
import '../../css/y/y_r30-4ux.css';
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
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v8_f5rsnl"/><path class="vfd1-slxa"/><path class="hezi9-12d"/></g><path class="y_r30-4ux"/><path class="c86qej-yb"/><path class="kp216gbxc"/></g>`,
		"fallback": "fmicon:lamp-charge-duotone",
	});
}

export default Component;
