import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qzsc5pbgr.css';
import '../../css/z/zmuljubko.css';
import '../../css/e/e68h271iz.css';
import '../../css/q/qsmc68b-w.css';
import '../../css/o/ogac021hk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qzsc5pbgr"/><path class="zmuljubko"/><path class="e68h271iz"/><path class="qsmc68b-w"/><path class="ogac021hk"/></g>`,
		"fallback": "kineticons:sticky-note-plus-duotone",
	});
}

export default Component;
