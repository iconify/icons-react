import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/afzsvk99n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="afzsvk99n"/>`,
		"fallback": "fmicon:emoji-sad-bold",
	});
}

export default Component;
