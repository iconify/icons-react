import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vtgcb8y9i.css';
import '../../css/o/ocu2cobvh.css';
import '../../css/q/qybiu8blu.css';
import '../../css/b/bpaln85ay.css';
import '../../css/z/zjobc_3ig.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vtgcb8y9i"/><path class="ocu2cobvh"/><path class="qybiu8blu"/><path class="bpaln85ay"/><path class="zjobc_3ig"/></g>`,
		"fallback": "kineticons:gpu",
	});
}

export default Component;
