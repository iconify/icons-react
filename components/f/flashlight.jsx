import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/evhm0ebjn.css';
import '../../css/h/h69pvjbbw.css';
import '../../css/g/gtzulh4kc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="evhm0ebjn"/><path class="h69pvjbbw"/><path class="gtzulh4kc"/></g>`,
		"fallback": "biskit:flashlight",
	});
}

export default Component;
