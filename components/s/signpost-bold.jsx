import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ajlapubjf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ajlapubjf"/>`,
		"fallback": "fmicon:signpost-bold",
	});
}

export default Component;
