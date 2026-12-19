import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vx2-p1bjy.css';
import '../../css/s/s0cgyfbez.css';
import '../../css/e/e5zzp3bbe.css';
import '../../css/m/m-u_dnb3o.css';
import '../../css/f/f07fa4bbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vx2-p1bjy"/><path class="s0cgyfbez"/></g><path class="e5zzp3bbe"/><path class="m-u_dnb3o"/><path class="f07fa4bbz"/></g>`,
		"fallback": "fmicon:message-add-2-duotone",
	});
}

export default Component;
