import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m7jop9i9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m7jop9i9z"/>`,
		"fallback": "vadivam:arrows-from-axis-horizontal",
	});
}

export default Component;
