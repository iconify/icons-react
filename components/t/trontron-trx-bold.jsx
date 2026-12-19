import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o3knpvbvp.css';
import '../../css/a/ad0__cccj.css';
import '../../css/g/gq578fbwh.css';
import '../../css/g/g141dwy4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o3knpvbvp"/><path class="ad0__cccj"/><path class="gq578fbwh"/><path class="g141dwy4f"/></g>`,
		"fallback": "fmicon:trontron-trx-bold",
	});
}

export default Component;
