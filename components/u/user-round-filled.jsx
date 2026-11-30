import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vdm1uq8wr.css';
import '../../css/q/qjxkv_33r.css';
import '../../css/c/czfs7wbhe.css';
import '../../css/w/wrte12bjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vdm1uq8wr"/><path class="qjxkv_33r"/><path class="czfs7wbhe"/><path class="wrte12bjr"/></g>`,
		"fallback": "kineticons:user-round-filled",
	});
}

export default Component;
