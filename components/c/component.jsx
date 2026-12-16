import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/k/kk9_m-ztt.css';
import '../../css/w/wqkhn8b4r.css';
import '../../css/h/hhnmwyzzx.css';
import '../../css/w/wdxp_nb8k.css';
import '../../css/g/gaajym_ll.css';
import '../../css/z/zlku_oy4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="kk9_m-ztt wm-shadow"/><path class="wm-shadow wqkhn8b4r"/><path class="hhnmwyzzx"/><path class="wdxp_nb8k"/><path class="gaajym_ll"/><path class="zlku_oy4v"/></g>`,
		"fallback": "withicons-brutal:component",
	});
}

export default Component;
