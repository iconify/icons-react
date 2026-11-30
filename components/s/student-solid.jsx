import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zjle5qwvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zjle5qwvy"/>`,
		"fallback": "iconaut:student-solid",
	});
}

export default Component;
