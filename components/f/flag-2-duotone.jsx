import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/y31fro9dy.css';
import '../../css/g/ge7f96t9r.css';
import '../../css/t/tv8odngcn.css';
import '../../css/x/xkaqbeblb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="y31fro9dy"/><path class="ge7f96t9r"/></g><path class="tv8odngcn"/><path class="xkaqbeblb"/></g>`,
		"fallback": "fmicon:flag-2-duotone",
	});
}

export default Component;
