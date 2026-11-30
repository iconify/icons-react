import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xd1n2u3yu.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xd1n2u3yu"/>`,
		"fallback": "pinhead:tall-eaved-gabled-building-with-door-and-scalene-triangle-outline",
	});
}

export default Component;
