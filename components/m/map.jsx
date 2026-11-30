import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/f/f92c28bpv.css';
import '../../css/q/q2u8qub4q.css';
import '../../css/t/t01f4_bnn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG4cLVzcXH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/></mask></defs><g mask="url(#SVG4cLVzcXH)"><path class="f92c28bpv"/></g><g mask="url(#SVG4cLVzcXH)"><path class="q2u8qub4q"/></g><g mask="url(#SVG4cLVzcXH)"><path class="t01f4_bnn"/></g></g>`,
		"fallback": "kubai-line:map",
	});
}

export default Component;
