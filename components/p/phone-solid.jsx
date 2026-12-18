import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bj6lttiya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="bj6lttiya"/>`,
		"fallback": "pikaicons:phone-solid",
	});
}

export default Component;
