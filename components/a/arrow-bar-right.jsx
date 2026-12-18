import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sermhec4d.css';
import '../../css/s/snigzclky.css';
import '../../css/n/ng7k4cb1d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sermhec4d"/><path class="snigzclky"/><path class="ng7k4cb1d"/></g>`,
		"fallback": "biskit:arrow-bar-right",
	});
}

export default Component;
