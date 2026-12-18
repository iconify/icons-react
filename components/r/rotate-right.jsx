import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cr7v8tb0l.css';
import '../../css/y/y9odwgm9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cr7v8tb0l"/><path class="y9odwgm9v"/></g>`,
		"fallback": "biskit:rotate-right",
	});
}

export default Component;
