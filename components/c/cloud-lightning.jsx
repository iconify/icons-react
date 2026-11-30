import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/x/x_tdjsb8g.css';
import '../../css/s/sy1mlkb_z.css';
import '../../css/b/bgtzokmwo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGig6cibvM" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="x_tdjsb8g"/></mask></defs><g mask="url(#SVGig6cibvM)"><path class="sy1mlkb_z"/></g><path class="bgtzokmwo"/></g>`,
		"fallback": "kubai-line:cloud-lightning",
	});
}

export default Component;
