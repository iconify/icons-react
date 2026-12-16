import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ywlmu6bhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ywlmu6bhg"/>`,
		"fallback": "withicons:a-arrow-down-solid",
	});
}

export default Component;
