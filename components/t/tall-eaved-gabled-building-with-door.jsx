import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gsqn0sbzu.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gsqn0sbzu"/>`,
		"fallback": "pinhead:tall-eaved-gabled-building-with-door",
	});
}

export default Component;
