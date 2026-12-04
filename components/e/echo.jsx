import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m91-g6bvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m91-g6bvq"/>`,
		"fallback": "thesvg-color:echo",
	});
}

export default Component;
