import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jx5jg4b3l.css';
import '../../css/q/q3wk2ubrw.css';
import '../../css/a/au4rkab0t.css';
import '../../css/n/nl01ywhlp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="jx5jg4b3l"/><path class="q3wk2ubrw wm-k"/><path class="au4rkab0t wm-k"/><path class="nl01ywhlp wm-a"/></g>`,
		"fallback": "withicons:shield-ban-sketch",
	});
}

export default Component;
