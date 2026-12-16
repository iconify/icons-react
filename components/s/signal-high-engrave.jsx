import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/a9uarxbvm.css';
import '../../css/w/ww5ok4bvg.css';
import '../../css/f/fgja-cb9z.css';
import '../../css/j/jasib-sek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="a9uarxbvm"/><path class="wm-shadow ww5ok4bvg"/><path class="fgja-cb9z"/><path class="jasib-sek wm-k"/></g>`,
		"fallback": "withicons:signal-high-engrave",
	});
}

export default Component;
