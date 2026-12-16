import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wssn1ma5s.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bsyas4bkz.css';
import '../../css/r/rvw7kybgw.css';
import '../../css/m/m6zw-fbmd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary wssn1ma5s"/><g class="dt0cm9dhy primary"><path class="bsyas4bkz"/><path class="rvw7kybgw"/><path class="m6zw-fbmd"/></g>`,
		"fallback": "iconaut:lunar-node-duo",
	});
}

export default Component;
