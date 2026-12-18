import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/ga2yo8cda.css';
import '../../css/n/n8ztwvbpk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ga2yo8cda"/><path class="n8ztwvbpk"/></g>`,
		"fallback": "biskit:clouds",
	});
}

export default Component;
