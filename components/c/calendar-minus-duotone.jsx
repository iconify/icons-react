import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xl8u7pich.css';
import '../../css/q/qsu9n_98r.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/h/h44rf0b-h.css';
import '../../css/j/j835zw5-z.css';
import '../../css/q/q7kpryb3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xl8u7pich"/><path class="qsu9n_98r"/><path class="a8cyhwbdj"/><path class="h44rf0b-h"/><path class="j835zw5-z"/><path class="q7kpryb3v"/></g>`,
		"fallback": "kineticons:calendar-minus-duotone",
	});
}

export default Component;
