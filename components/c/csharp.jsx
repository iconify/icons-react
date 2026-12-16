import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v8-dobm9w.css';

const viewBox = {"width":255.58,"height":290.11,"top":-1.43};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v8-dobm9w"/>`,
		"fallback": "thesvg:csharp",
	});
}

export default Component;
