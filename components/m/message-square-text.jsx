import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gutxtml6i.css';
import '../../css/d/dyhbrquyp.css';
import '../../css/d/dwl4kq2iw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="gutxtml6i"/><path class="dyhbrquyp"/><path class="dwl4kq2iw"/></g>`,
		"fallback": "matita:message-square-text",
	});
}

export default Component;
