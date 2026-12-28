import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cst3g9b0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cst3g9b0i"/>`,
		"fallback": "vadivam:align-start-vertical",
	});
}

export default Component;
