import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jpj5inqte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jpj5inqte primary"/>`,
		"fallback": "iconaut:notion-duotone",
	});
}

export default Component;
