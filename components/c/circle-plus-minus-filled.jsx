import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/diisw6bed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="diisw6bed"/>`,
		"fallback": "tabler:circle-plus-minus-filled",
	});
}

export default Component;
