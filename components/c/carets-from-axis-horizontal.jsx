import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ol8_plwuk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ol8_plwuk"/>`,
		"fallback": "vadivam:carets-from-axis-horizontal",
	});
}

export default Component;
