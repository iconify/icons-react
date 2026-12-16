import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/yok5v24cn.css';
import '../../css/a/a4iqbkfny.css';
import '../../css/k/kj5m34bzq.css';
import '../../css/z/z6ttvkb1f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow yok5v24cn"/><path class="a4iqbkfny wm-shadow"/><path class="kj5m34bzq"/><path class="z6ttvkb1f"/></g>`,
		"fallback": "withicons-brutal:bed",
	});
}

export default Component;
