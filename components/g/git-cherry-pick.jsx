import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y53r-6bqr.css';
import '../../css/j/j9ycbx8re.css';
import '../../css/z/zal6o-ble.css';
import '../../css/x/xjy9r1b3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y53r-6bqr"/><path class="j9ycbx8re wm-a"/><path class="wm-s zal6o-ble"/><path class="wm-s xjy9r1b3d"/></g>`,
		"fallback": "withicons:git-cherry-pick",
	});
}

export default Component;
