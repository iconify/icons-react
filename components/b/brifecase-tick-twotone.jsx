import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pibi4xbmu.css';
import '../../css/h/hm302tbem.css';
import '../../css/n/nfravubbr.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/q/qz1tlxbum.css';
import '../../css/e/eojg2sb0b.css';
import '../../css/a/alrx3_9qt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pibi4xbmu"/><path class="hm302tbem"/><path class="nfravubbr"/><g class="fj-6xh4wb"><path class="qz1tlxbum"/><path class="eojg2sb0b"/><path class="alrx3_9qt"/></g></g>`,
		"fallback": "fmicon:brifecase-tick-twotone",
	});
}

export default Component;
