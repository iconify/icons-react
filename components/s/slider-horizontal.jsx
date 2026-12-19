import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yl4lbgjwr.css';
import '../../css/b/befv50dbe.css';
import '../../css/u/uv7lk7bfs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yl4lbgjwr"/><path class="befv50dbe"/><path class="uv7lk7bfs"/></g>`,
		"fallback": "fmicon:slider-horizontal",
	});
}

export default Component;
