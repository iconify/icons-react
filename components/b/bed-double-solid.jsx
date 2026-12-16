import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b-e9q7nan.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b-e9q7nan"/>`,
		"fallback": "withicons:bed-double-solid",
	});
}

export default Component;
