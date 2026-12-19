import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/z09_jkr6y.css';
import '../../css/x/xheme-bxj.css';
import '../../css/z/z4vspd0eb.css';
import '../../css/r/rnlcpxbqe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="z09_jkr6y"/><path class="xheme-bxj"/></g><path class="z4vspd0eb"/><path class="rnlcpxbqe"/></g>`,
		"fallback": "fmicon:user-duotone",
	});
}

export default Component;
