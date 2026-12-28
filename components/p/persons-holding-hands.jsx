import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h4u3tekvp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h4u3tekvp"/>`,
		"fallback": "vadivam:persons-holding-hands",
	});
}

export default Component;
