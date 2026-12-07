import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x4on7mnsi.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x4on7mnsi"/>`,
		"fallback": "pinhead:sign-with-flush-left-text-on-post-with-base-plate",
	});
}

export default Component;
