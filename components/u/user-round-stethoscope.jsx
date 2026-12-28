import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ev0s8q7ew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ev0s8q7ew"/>`,
		"fallback": "vadivam:user-round-stethoscope",
	});
}

export default Component;
