import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nul-4f5en.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nul-4f5en"/>`,
		"fallback": "qingicon:brain-ai",
	});
}

export default Component;
