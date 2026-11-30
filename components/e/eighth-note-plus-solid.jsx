import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mrh-3bb0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mrh-3bb0n"/>`,
		"fallback": "iconaut:eighth-note-plus-solid",
	});
}

export default Component;
