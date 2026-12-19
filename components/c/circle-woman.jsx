import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d9uuw1m3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d9uuw1m3u"/>`,
		"fallback": "qingicon:circle-woman",
	});
}

export default Component;
