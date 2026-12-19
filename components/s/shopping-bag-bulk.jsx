import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pkl8h4b4r.css';
import '../../css/w/wtfbqjare.css';
import '../../css/m/mzyfti5kn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pkl8h4b4r"/><path class="wtfbqjare"/><path class="mzyfti5kn"/></g>`,
		"fallback": "fmicon:shopping-bag-bulk",
	});
}

export default Component;
