import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s41ygmbfn.css';
import '../../css/t/t75m8ybjs.css';
import '../../css/r/rhn29xbjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="s41ygmbfn"/><path class="t75m8ybjs"/><path class="rhn29xbjh"/></g>`,
		"fallback": "kubai-line:wallet",
	});
}

export default Component;
