import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nj7bx8bwo.css';
import '../../css/l/lee2lvbjg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nj7bx8bwo"/><path class="lee2lvbjg"/></g>`,
		"fallback": "biskit:whisk",
	});
}

export default Component;
