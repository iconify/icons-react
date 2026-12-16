import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/u1_-ldbdq.css';
import '../../css/b/bk9162k4n.css';
import '../../css/b/bcrsdsb1g.css';
import '../../css/f/f57204byg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="u1_-ldbdq wm-k"/><path class="bk9162k4n wm-a"/><path class="bcrsdsb1g wm-k"/><path class="f57204byg wm-a"/></g>`,
		"fallback": "withicons:text-quote-sketch",
	});
}

export default Component;
