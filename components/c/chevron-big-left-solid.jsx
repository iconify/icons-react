import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fdz5i1b5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fdz5i1b5p"/>`,
		"fallback": "pikaicons:chevron-big-left-solid",
	});
}

export default Component;
