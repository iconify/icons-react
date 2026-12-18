import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xue0c2b3t.css';
import '../../css/k/knkuhacur.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xue0c2b3t"/><path class="knkuhacur"/>`,
		"fallback": "pikaicons:trophy-duo-stroke",
	});
}

export default Component;
