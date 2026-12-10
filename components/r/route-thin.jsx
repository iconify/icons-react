import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qkkn2novd.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qkkn2novd"/>`,
		"fallback": "pullo:route-thin",
	});
}

export default Component;
