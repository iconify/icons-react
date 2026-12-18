import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d2waon-lu.css';
import '../../css/u/ufqamey_u.css';
import '../../css/p/pymq3nb7x.css';
import '../../css/l/lttjh_b1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="d2waon-lu"/><path class="ufqamey_u"/><path class="pymq3nb7x"/><path class="lttjh_b1c"/></g>`,
		"fallback": "biskit:hammer-2",
	});
}

export default Component;
