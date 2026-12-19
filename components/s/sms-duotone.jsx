import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/a_3o88bxn.css';
import '../../css/j/jcgb-nb5n.css';
import '../../css/t/tlsqrsb7w.css';
import '../../css/g/gy6rrrbuk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="a_3o88bxn"/><path class="jcgb-nb5n"/></g><path class="tlsqrsb7w"/><path class="gy6rrrbuk"/></g>`,
		"fallback": "fmicon:sms-duotone",
	});
}

export default Component;
