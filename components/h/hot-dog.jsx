import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qp43g69gd.css';
import '../../css/w/wym2g7bgx.css';
import '../../css/l/lqiixburs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qp43g69gd"/><path class="wm-a wym2g7bgx"/><path class="lqiixburs wm-a"/></g>`,
		"fallback": "withicons:hot-dog",
	});
}

export default Component;
