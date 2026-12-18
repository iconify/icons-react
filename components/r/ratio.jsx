import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/n/n5kwy_bof.css';
import '../../css/u/u2odv9bic.css';
import '../../css/e/e71fifbsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGxB7EHb0H" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="n5kwy_bof"/></mask></defs><g mask="url(#SVGxB7EHb0H)"><path class="u2odv9bic"/></g><path class="e71fifbsc"/></g>`,
		"fallback": "kubai-line:ratio",
	});
}

export default Component;
