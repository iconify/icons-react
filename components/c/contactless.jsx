import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fo-w2lb3n.css';
import '../../css/f/f2inf8bah.css';
import '../../css/d/dfbssmbfv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fo-w2lb3n"/><path class="f2inf8bah"/><path class="dfbssmbfv"/></g>`,
		"fallback": "biskit:contactless",
	});
}

export default Component;
