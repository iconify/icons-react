import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i8rb4ycjk.css';
import '../../css/f/f5ay05zjp.css';
import '../../css/n/noiusnb0d.css';
import '../../css/b/bm_zaqg_k.css';
import '../../css/u/uxpo3do7o.css';
import '../../css/t/t0scqmpcl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="i8rb4ycjk"/><circle class="f5ay05zjp"/><circle class="noiusnb0d"/><path class="bm_zaqg_k"/><rect class="uxpo3do7o"/><path class="t0scqmpcl"/></g>`,
		"fallback": "siunta:tracking-steps",
	});
}

export default Component;
