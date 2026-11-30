import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gkn0q9-af.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gkn0q9-af"/>`,
		"fallback": "kineticons:letter-c",
	});
}

export default Component;
