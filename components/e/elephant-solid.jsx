import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jo0fvj12h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jo0fvj12h"/>`,
		"fallback": "withicons:elephant-solid",
	});
}

export default Component;
