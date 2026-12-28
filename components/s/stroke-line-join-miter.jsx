import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dxpgh9bda.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dxpgh9bda"/>`,
		"fallback": "vadivam:stroke-line-join-miter",
	});
}

export default Component;
