import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c_7vg249t.css';
import '../../css/d/ds1ie8b9h.css';
import '../../css/a/azytxvbrm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c_7vg249t"/><path class="ds1ie8b9h"/><path class="azytxvbrm"/></g>`,
		"fallback": "fmicon:book-saved-bulk",
	});
}

export default Component;
