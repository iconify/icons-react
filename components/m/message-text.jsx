import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dsgiclbbz.css';
import '../../css/o/od9ozxo2q.css';
import '../../css/c/c0gypbb3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dsgiclbbz"/><path class="od9ozxo2q"/><path class="c0gypbb3b"/></g>`,
		"fallback": "fmicon:message-text",
	});
}

export default Component;
