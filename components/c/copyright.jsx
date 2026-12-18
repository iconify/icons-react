import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jvdv5swju.css';
import '../../css/y/y3g07kf4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jvdv5swju"/><path class="y3g07kf4k"/></g>`,
		"fallback": "biskit:copyright",
	});
}

export default Component;
