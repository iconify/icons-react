import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u9d2d93ni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u9d2d93ni"/>`,
		"fallback": "fmicon:information-bold",
	});
}

export default Component;
