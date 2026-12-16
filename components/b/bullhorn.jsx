import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ogm1rgdyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ogm1rgdyq"/>`,
		"fallback": "meteor-icons:bullhorn",
	});
}

export default Component;
