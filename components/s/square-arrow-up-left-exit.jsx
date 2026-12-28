import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u8rnkhb5t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u8rnkhb5t"/>`,
		"fallback": "vadivam:square-arrow-up-left-exit",
	});
}

export default Component;
