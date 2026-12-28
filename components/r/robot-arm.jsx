import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b7ej8f9bt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b7ej8f9bt"/>`,
		"fallback": "vadivam:robot-arm",
	});
}

export default Component;
