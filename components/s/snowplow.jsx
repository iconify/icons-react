import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a909i3bnt.css';

const viewBox = {"width":332,"height":300};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a909i3bnt"/>`,
		"fallback": "thesvg-color:snowplow",
	});
}

export default Component;
