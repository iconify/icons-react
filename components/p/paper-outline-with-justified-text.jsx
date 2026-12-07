import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xzti_oblq.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xzti_oblq"/>`,
		"fallback": "pinhead:paper-outline-with-justified-text",
	});
}

export default Component;
