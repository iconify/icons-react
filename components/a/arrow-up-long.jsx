import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sz9h_83gk.css';
import '../../css/o/ojv2i-bxi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sz9h_83gk"/><path class="ojv2i-bxi"/></g>`,
		"fallback": "biskit:arrow-up-long",
	});
}

export default Component;
