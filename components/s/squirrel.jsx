import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/w9lpt7bgw.css';
import '../../css/w/wj4_dvpjh.css';
import '../../css/r/r-vhvkb4t.css';
import '../../css/x/xch_imb9i.css';
import '../../css/e/e898ui9aj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="w9lpt7bgw wm-shadow"/><path class="wj4_dvpjh"/><path class="r-vhvkb4t"/><path class="xch_imb9i"/><path class="e898ui9aj"/></g>`,
		"fallback": "withicons-retro:squirrel",
	});
}

export default Component;
