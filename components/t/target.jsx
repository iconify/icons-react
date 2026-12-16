import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2r5wi0py.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d2r5wi0py"/>`,
		"fallback": "pinhead:target",
	});
}

export default Component;
