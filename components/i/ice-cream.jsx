import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/k/k1o0ntb_p.css';
import '../../css/a/an5zburjk.css';
import '../../css/c/cfr9h4brg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGiJG8Ee4Q" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="k1o0ntb_p"/></mask></defs><g mask="url(#SVGiJG8Ee4Q)"><path class="an5zburjk"/></g><path class="cfr9h4brg"/></g>`,
		"fallback": "kubai-line:ice-cream",
	});
}

export default Component;
