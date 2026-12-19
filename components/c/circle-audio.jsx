import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x2k1fdbyx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x2k1fdbyx"/>`,
		"fallback": "qingicon:circle-audio",
	});
}

export default Component;
