import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q4dp8jb-g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q4dp8jb-g"/>`,
		"fallback": "qingicon:speed",
	});
}

export default Component;
