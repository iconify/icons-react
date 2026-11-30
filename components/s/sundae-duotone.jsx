import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g-l-a5mnq.css';
import '../../css/l/lyh8c17jd.css';
import '../../css/j/jqoz54sjj.css';
import '../../css/h/hf4medc5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g-l-a5mnq"/><path class="lyh8c17jd"/><path class="jqoz54sjj"/><path class="hf4medc5o"/><path class="lyh8c17jd"/></g>`,
		"fallback": "kineticons:sundae-duotone",
	});
}

export default Component;
