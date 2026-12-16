import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yd6rsn8qr.css';
import '../../css/m/mubzf072w.css';
import '../../css/w/wl4gvdauo.css';
import '../../css/p/py731elns.css';
import '../../css/g/g33a4ls5v.css';
import '../../css/w/w5mvvbb_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k yd6rsn8qr"/><path class="mubzf072w wm-k"/><path class="wl4gvdauo wm-k"/><path class="py731elns wm-k"/><path class="g33a4ls5v wm-k"/><path class="w5mvvbb_y wm-s"/></g>`,
		"fallback": "withicons:rakhi-sketch",
	});
}

export default Component;
