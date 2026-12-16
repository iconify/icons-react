import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/j/jmh0i41ok.css';
import '../../css/s/s4h5wnbmr.css';
import '../../css/s/s2pd7cbsn.css';
import '../../css/o/oa1i_qboa.css';
import '../../css/d/d1508ub6q.css';
import '../../css/h/hbjf2yb8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="jmh0i41ok wm-deco"/><path class="s4h5wnbmr wm-k"/><circle class="s2pd7cbsn wm-k"/><circle class="oa1i_qboa wm-k"/><circle class="d1508ub6q wm-k"/><path class="hbjf2yb8i wm-a"/></g>`,
		"fallback": "withicons:wreath-blueprint",
	});
}

export default Component;
