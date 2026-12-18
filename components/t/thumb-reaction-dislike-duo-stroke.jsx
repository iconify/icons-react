import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dtdy59spg.css';
import '../../css/s/s0vg9ac4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dtdy59spg"/><path class="s0vg9ac4a"/>`,
		"fallback": "pikaicons:thumb-reaction-dislike-duo-stroke",
	});
}

export default Component;
