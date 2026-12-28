import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u23j1ciae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u23j1ciae"/>`,
		"fallback": "vadivam:hammer-ball-peen",
	});
}

export default Component;
