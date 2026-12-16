import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t1-wxrb2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t1-wxrb2z wm-k"/>`,
		"fallback": "withicons:avatar-frog-solid",
	});
}

export default Component;
