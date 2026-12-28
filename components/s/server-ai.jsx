import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gl5g0bbgp.css';
import '../../css/n/nqqi78fer.css';
import '../../css/s/s_uippdbk.css';
import '../../css/t/tr3frx9dn.css';
import '../../css/z/z8qipqb0l.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="gl5g0bbgp"/><path class="nqqi78fer"/><path class="s_uippdbk"/><path class="tr3frx9dn"/><path class="z8qipqb0l"/><path class="qeb0icuyk"/></g>`,
		"fallback": "kubai-line:server-ai",
	});
}

export default Component;
