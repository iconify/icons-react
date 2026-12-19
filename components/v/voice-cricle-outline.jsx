import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c2janu9_r.css';
import '../../css/w/wi9eoib1r.css';
import '../../css/z/zs_xwf8ek.css';
import '../../css/c/cmutmcbak.css';
import '../../css/i/ikxrfnb4b.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c2janu9_r"/><path class="wi9eoib1r"/><path class="zs_xwf8ek"/><path class="cmutmcbak"/><path class="ikxrfnb4b"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:voice-cricle-outline",
	});
}

export default Component;
