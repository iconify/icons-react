import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o2wi-49tr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o2wi-49tr"/>`,
		"fallback": "vadivam:goal",
	});
}

export default Component;
