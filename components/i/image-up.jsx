import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bh7it6-oh.css';
import '../../css/e/eicgv68cy.css';
import '../../css/c/cjeufchxw.css';
import '../../css/e/e_9e68b0e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="bh7it6-oh"/><path class="eicgv68cy"/><path class="cjeufchxw"/><path class="e_9e68b0e"/></g>`,
		"fallback": "kubai-line:image-up",
	});
}

export default Component;
