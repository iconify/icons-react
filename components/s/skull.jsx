import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qg2nq_bph.css';
import '../../css/z/z0luo7bnw.css';
import '../../css/k/kb1ol9bjn.css';
import '../../css/l/luw20wz0m.css';
import '../../css/x/x33v1vb1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="qg2nq_bph wm-shadow"/><path class="wm-shadow z0luo7bnw"/><path class="kb1ol9bjn"/><path class="luw20wz0m"/><path class="x33v1vb1e"/></g>`,
		"fallback": "withicons-brutal:skull",
	});
}

export default Component;
