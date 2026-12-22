import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qyf-1_e4g.css';
import '../../css/b/b1ao8bcry.css';
import '../../css/i/inf8g4buf.css';
import '../../css/q/qwd347bnq.css';
import '../../css/p/ph73zvbxs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qyf-1_e4g"/><path class="b1ao8bcry"/><path class="inf8g4buf"/><path class="qwd347bnq"/><path class="ph73zvbxs"/></g>`,
		"fallback": "matita:briefcase-business",
	});
}

export default Component;
