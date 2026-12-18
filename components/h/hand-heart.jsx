import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ypsahyb5d.css';
import '../../css/k/k471uvbil.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ypsahyb5d"/><path class="k471uvbil"/></g>`,
		"fallback": "biskit:hand-heart",
	});
}

export default Component;
