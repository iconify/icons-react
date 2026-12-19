import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vx2-p1bjy.css';
import '../../css/f/f11w46boy.css';
import '../../css/e/e5zzp3bbe.css';
import '../../css/m/m-u_dnb3o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vx2-p1bjy"/><path class="f11w46boy"/></g><path class="e5zzp3bbe"/><path class="m-u_dnb3o"/></g>`,
		"fallback": "fmicon:message-minus-duotone",
	});
}

export default Component;
