import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xdeedftda.css';
import '../../css/n/ncu1y1bvb.css';
import '../../css/r/r47j51b6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="xdeedftda"/><path class="ncu1y1bvb"/><path class="r47j51b6u"/></g>`,
		"fallback": "matita:heading",
	});
}

export default Component;
