import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/o/oq470nbmu.css';
import '../../css/o/ocefn8b3c.css';
import '../../css/u/u89vwz4xg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGbtu6vdBH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="oq470nbmu"/></mask></defs><g mask="url(#SVGbtu6vdBH)"><path class="ocefn8b3c"/></g><path class="u89vwz4xg"/></g>`,
		"fallback": "kubai-line:clouds",
	});
}

export default Component;
