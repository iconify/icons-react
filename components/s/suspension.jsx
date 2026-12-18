import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gl-pwxaya.css';
import '../../css/u/ud5x6fbtb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gl-pwxaya"/><path class="ud5x6fbtb"/></g>`,
		"fallback": "biskit:suspension",
	});
}

export default Component;
