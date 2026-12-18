import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/l/l49xpyboi.css';
import '../../css/c/cp9xwlb0z.css';
import '../../css/o/oc1yg9btx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="l49xpyboi"/><path class="cp9xwlb0z"/></g><path class="oc1yg9btx"/>`,
		"fallback": "pikaicons:sparkle-ai-01-duo-solid",
	});
}

export default Component;
