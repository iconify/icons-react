import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/asl177w7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="asl177w7u"/>`,
		"fallback": "fmicon:electricity-bold",
	});
}

export default Component;
