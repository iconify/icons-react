import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rv7cmfb6f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rv7cmfb6f"/>`,
		"fallback": "qingicon:volume-low",
	});
}

export default Component;
