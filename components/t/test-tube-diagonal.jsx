import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ulv7xbbdr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ulv7xbbdr"/>`,
		"fallback": "vadivam:test-tube-diagonal",
	});
}

export default Component;
