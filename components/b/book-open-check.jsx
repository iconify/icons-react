import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oim4ow-2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oim4ow-2e"/>`,
		"fallback": "vadivam:book-open-check",
	});
}

export default Component;
