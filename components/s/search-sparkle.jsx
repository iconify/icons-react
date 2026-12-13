import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cnpa5sdvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cnpa5sdvw"/>`,
		"fallback": "meteor-icons:search-sparkle",
	});
}

export default Component;
