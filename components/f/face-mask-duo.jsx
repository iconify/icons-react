import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d5cj46yoc.css';
import '../../css/v/vz9cn8ayh.css';
import '../../css/n/njqwu2ymy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d5cj46yoc"/><path class="vz9cn8ayh"/><path class="njqwu2ymy"/></g>`,
		"fallback": "withicons:face-mask-duo",
	});
}

export default Component;
