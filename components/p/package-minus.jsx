import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/q3pkj-qfe.css';
import '../../css/c/c527oab2r.css';
import '../../css/w/w9s15g1kk.css';
import '../../css/f/f_djbd7lk.css';
import '../../css/f/fk716gbyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="q3pkj-qfe"/><path class="c527oab2r"/><path class="w9s15g1kk"/><path class="f_djbd7lk"/><path class="fk716gbyo"/></g>`,
		"fallback": "matita:package-minus",
	});
}

export default Component;
