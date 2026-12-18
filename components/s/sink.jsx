import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x_85i2r7a.css';
import '../../css/u/us3rbk39v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x_85i2r7a"/><line x1="3" x2="21" y1="10.5" y2="10.5"/><path class="us3rbk39v"/></g>`,
		"fallback": "nodo:sink",
	});
}

export default Component;
