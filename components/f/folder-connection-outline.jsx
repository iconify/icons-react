import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w78x0wbay.css';
import '../../css/f/f2o88e9nh.css';
import '../../css/u/uikq8zrux.css';
import '../../css/e/ec1auybei.css';
import '../../css/n/ni99s7bwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w78x0wbay"/><path class="f2o88e9nh"/><path class="uikq8zrux"/><path class="ec1auybei"/><path class="ni99s7bwm"/></g>`,
		"fallback": "fmicon:folder-connection-outline",
	});
}

export default Component;
