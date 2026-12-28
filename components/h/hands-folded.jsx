import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gt05aqb4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gt05aqb4g"/>`,
		"fallback": "vadivam:hands-folded",
	});
}

export default Component;
