import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/y/y3c9r13lv.css';
import '../../css/j/jo1bz6_1k.css';
import '../../css/d/dn_ee-ouv.css';
import '../../css/i/ij0jo7b5t.css';
import '../../css/x/xc_je6bwo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="y3c9r13lv"/><path class="jo1bz6_1k wm-shine"/><path class="dn_ee-ouv wm-k"/><path class="ij0jo7b5t wm-a"/><path class="wm-deco xc_je6bwo"/></g>`,
		"fallback": "withicons-kawaii:heart-pulse",
	});
}

export default Component;
