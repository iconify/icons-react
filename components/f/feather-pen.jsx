import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pgf-4qbxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pgf-4qbxr"/>`,
		"fallback": "qingicon:feather-pen",
	});
}

export default Component;
