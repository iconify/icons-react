import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v-b26uo0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v-b26uo0t"/>`,
		"fallback": "iconaut:npm-solid",
	});
}

export default Component;
