import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n-8oj9qpy.css';
import '../../css/m/me5di6b1u.css';
import '../../css/g/gyhrxq8cv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="n-8oj9qpy"/><path class="me5di6b1u"/><path class="gyhrxq8cv"/></g>`,
		"fallback": "kubai-line:snowman",
	});
}

export default Component;
