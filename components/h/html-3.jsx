import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/k2h2gzjnd.css';
import '../../css/k/k4ycn4rap.css';
import '../../css/t/tty8u0xcx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="k2h2gzjnd"/><path class="k4ycn4rap"/><path class="tty8u0xcx"/></g>`,
		"fallback": "fmicon:html-3",
	});
}

export default Component;
