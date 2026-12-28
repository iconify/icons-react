import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dg3tmhb6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dg3tmhb6d"/>`,
		"fallback": "vadivam:text-pen",
	});
}

export default Component;
