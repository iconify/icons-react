import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/uh0z94aiq.css';
import '../../css/r/rwltbuopr.css';
import '../../css/j/jk8juwbzq.css';
import '../../css/k/kcdsq1bdb.css';
import '../../css/a/avbxodb4z.css';
import '../../css/c/cka8m8b8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="uh0z94aiq wm-shadow"/><path class="rwltbuopr wm-shadow"/><path class="jk8juwbzq"/><path class="kcdsq1bdb"/><path class="avbxodb4z"/><path class="cka8m8b8g"/></g>`,
		"fallback": "withicons-brutal:crayon",
	});
}

export default Component;
