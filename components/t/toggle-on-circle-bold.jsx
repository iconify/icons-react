import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u9-l5irdf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u9-l5irdf"/>`,
		"fallback": "fmicon:toggle-on-circle-bold",
	});
}

export default Component;
