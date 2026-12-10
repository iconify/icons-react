import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cgrx9o5-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cgrx9o5-t"/>`,
		"fallback": "tabler:border-all-split-vertical",
	});
}

export default Component;
