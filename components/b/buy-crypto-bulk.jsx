import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wzjja3beh.css';
import '../../css/x/x2-gqjeqd.css';
import '../../css/p/p89x2gbfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wzjja3beh"/><path class="x2-gqjeqd"/><path class="p89x2gbfy"/></g>`,
		"fallback": "fmicon:buy-crypto-bulk",
	});
}

export default Component;
