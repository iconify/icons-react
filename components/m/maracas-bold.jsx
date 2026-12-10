import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lfdpl5t9g.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lfdpl5t9g"/>`,
		"fallback": "pullo:maracas-bold",
	});
}

export default Component;
