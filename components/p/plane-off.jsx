import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yx00amb1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yx00amb1l"/>`,
		"fallback": "vadivam:plane-off",
	});
}

export default Component;
