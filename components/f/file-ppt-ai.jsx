import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wugzz1lqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wugzz1lqs"/>`,
		"fallback": "qingicon:file-ppt-ai",
	});
}

export default Component;
