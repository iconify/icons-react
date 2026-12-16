import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ojwjb5bik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ojwjb5bik"/>`,
		"fallback": "withicons:trash-x-gloss",
	});
}

export default Component;
