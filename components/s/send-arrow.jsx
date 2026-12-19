import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/imfoshban.css';
import '../../css/c/cr68u7bov.css';
import '../../css/t/td2iudb5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="imfoshban"/><path class="cr68u7bov"/><path class="td2iudb5j"/></g>`,
		"fallback": "fmicon:send-arrow",
	});
}

export default Component;
