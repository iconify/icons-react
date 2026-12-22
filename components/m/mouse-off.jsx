import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/w9nesvtyj.css';
import '../../css/k/kz6ivcc8o.css';
import '../../css/a/afuvycbdw.css';
import '../../css/f/fy4bwhwbc.css';
import '../../css/e/e6zlk3t0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="w9nesvtyj"/><path class="kz6ivcc8o"/><path class="afuvycbdw"/><path class="fy4bwhwbc"/><path class="e6zlk3t0i"/></g>`,
		"fallback": "matita:mouse-off",
	});
}

export default Component;
