import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r61s9xzoy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r61s9xzoy"/>`,
		"fallback": "qingicon:workflow-ai",
	});
}

export default Component;
