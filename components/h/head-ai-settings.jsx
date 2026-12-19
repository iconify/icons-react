import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/ss4lvy87a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ss4lvy87a"/>`,
		"fallback": "qingicon:head-ai-settings",
	});
}

export default Component;
