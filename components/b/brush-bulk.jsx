import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wl3d7lbqg.css';
import '../../css/h/hk_6hf97b.css';
import '../../css/s/sph0aplqh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wl3d7lbqg"/><path class="hk_6hf97b"/><path class="sph0aplqh"/></g>`,
		"fallback": "fmicon:brush-bulk",
	});
}

export default Component;
