import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/phpjxacvm.css';
import '../../css/y/yt70zc7ng.css';
import '../../css/x/x61dk4b1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="phpjxacvm"/><path class="yt70zc7ng"/><path class="x61dk4b1s"/></g>`,
		"fallback": "fmicon:book-saved-outline",
	});
}

export default Component;
