import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bmu9zkb-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bmu9zkb-t"/>`,
		"fallback": "qingicon:square-video-ai",
	});
}

export default Component;
