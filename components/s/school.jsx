import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/k/ks3q2ubxn.css';
import '../../css/m/mie-edcjr.css';
import '../../css/r/r7wn7ovwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG4cLVzcXH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/></mask></defs><g mask="url(#SVG4cLVzcXH)"><path class="ks3q2ubxn"/></g><g mask="url(#SVG4cLVzcXH)"><path class="mie-edcjr"/></g><g mask="url(#SVG4cLVzcXH)"><path class="r7wn7ovwv"/></g></g>`,
		"fallback": "kubai-line:school",
	});
}

export default Component;
