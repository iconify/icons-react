import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c-jt9b1yh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c-jt9b1yh"/>`,
		"fallback": "vadivam:carets-from-axis-dashed-horizontal",
	});
}

export default Component;
