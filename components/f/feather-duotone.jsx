import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xbh8agc3x.css';
import '../../css/p/pbzeq4b1a.css';
import '../../css/e/e38t2ub2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xbh8agc3x"/><path class="xbh8agc3x"/><path class="pbzeq4b1a"/><path class="e38t2ub2y"/></g>`,
		"fallback": "kineticons:feather-duotone",
	});
}

export default Component;
