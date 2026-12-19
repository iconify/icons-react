import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vqze9-b7v.css';
import '../../css/v/v86pncb_w.css';
import '../../css/m/m-rpbwbgx.css';
import '../../css/h/h1c0uccju.css';
import '../../css/d/dml9xbb_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vqze9-b7v"/><path class="v86pncb_w"/><path class="m-rpbwbgx"/><path class="h1c0uccju"/><path class="dml9xbb_c"/></g>`,
		"fallback": "fmicon:radar-security-bold",
	});
}

export default Component;
