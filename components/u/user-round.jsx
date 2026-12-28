import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jh4t43b5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jh4t43b5o"/>`,
		"fallback": "vadivam:user-round",
	});
}

export default Component;
