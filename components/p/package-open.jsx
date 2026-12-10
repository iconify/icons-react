import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xcq32qdyy.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xcq32qdyy"/>`,
		"fallback": "pullo:package-open",
	});
}

export default Component;
