import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wmjci0s9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wmjci0s9p"/>`,
		"fallback": "qingicon:square-text-to-music",
	});
}

export default Component;
