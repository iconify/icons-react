import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/t/t8ldmtbrf.css';
import '../../css/q/qfwje0z3c.css';
import '../../css/p/puktvibdr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGnD1tweWx" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="t8ldmtbrf"/></mask></defs><g mask="url(#SVGnD1tweWx)"><path class="qfwje0z3c"/></g><path class="puktvibdr"/></g>`,
		"fallback": "kubai-line:cloud-upload",
	});
}

export default Component;
