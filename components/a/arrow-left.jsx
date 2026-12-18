import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sj5odtb9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sj5odtb9i"/>`,
		"fallback": "pikaicons:arrow-left",
	});
}

export default Component;
