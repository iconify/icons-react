import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dj___tmus.css';
import '../../css/n/ned6msb8z.css';
import '../../css/p/pkqhx0brz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dj___tmus"/><path class="ned6msb8z"/><path class="pkqhx0brz"/></g>`,
		"fallback": "biskit:cloud-storage",
	});
}

export default Component;
