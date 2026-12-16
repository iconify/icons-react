import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fdtjcsl5p.css';
import '../../css/w/wj0bafbya.css';
import '../../css/e/epljghyqo.css';
import '../../css/m/mr4htebpu.css';
import '../../css/g/g-f8jso9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="fdtjcsl5p"/><path class="wj0bafbya wm-k"/><path class="epljghyqo wm-s"/><path class="mr4htebpu wm-k"/><path class="g-f8jso9b wm-s"/></g>`,
		"fallback": "withicons:user-key-sketch",
	});
}

export default Component;
