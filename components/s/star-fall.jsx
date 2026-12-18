import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u3s4g7nnh.css';
import '../../css/l/lkqf6ybhy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u3s4g7nnh"/><path class="lkqf6ybhy"/></g>`,
		"fallback": "biskit:star-fall",
	});
}

export default Component;
