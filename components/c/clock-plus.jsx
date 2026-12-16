import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/e/ex9zdjbxi.css';
import '../../css/n/np4d0ebdv.css';
import '../../css/t/ttreygbsg.css';
import '../../css/b/bmo_ffbmt.css';
import '../../css/c/c3wgojkty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ex9zdjbxi"/><path class="np4d0ebdv wm-shine"/><path class="ttreygbsg wm-k"/><path class="bmo_ffbmt wm-a"/><path class="c3wgojkty wm-s"/></g>`,
		"fallback": "withicons-kawaii:clock-plus",
	});
}

export default Component;
