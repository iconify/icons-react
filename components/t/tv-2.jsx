import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vx614jb3g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vx614jb3g"/>`,
		"fallback": "qingicon:tv-2",
	});
}

export default Component;
