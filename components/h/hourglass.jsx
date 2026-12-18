import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/abpu75b5z.css';
import '../../css/d/dzq1_9odj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="abpu75b5z"/><path class="dzq1_9odj"/></g>`,
		"fallback": "biskit:hourglass",
	});
}

export default Component;
