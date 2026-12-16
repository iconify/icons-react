import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xxy4eau_a.css';
import '../../css/u/uujgzzyfl.css';
import '../../css/m/mrmphxbzc.css';
import '../../css/m/mm5_-njbk.css';
import '../../css/r/rja-ow1cy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow xxy4eau_a"/><path class="uujgzzyfl wm-shadow"/><path class="mrmphxbzc"/><path class="mm5_-njbk"/><path class="rja-ow1cy"/></g>`,
		"fallback": "withicons-brutal:file-user",
	});
}

export default Component;
