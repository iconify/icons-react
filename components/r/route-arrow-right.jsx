import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tdv21jbsa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tdv21jbsa"/>`,
		"fallback": "vadivam:route-arrow-right",
	});
}

export default Component;
