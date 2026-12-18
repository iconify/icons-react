import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nbelesbbi.css';
import '../../css/a/ap9jvhbgy.css';
import '../../css/x/xcbmac9yd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nbelesbbi"/><path class="ap9jvhbgy"/><path class="xcbmac9yd"/></g>`,
		"fallback": "biskit:heart-add",
	});
}

export default Component;
