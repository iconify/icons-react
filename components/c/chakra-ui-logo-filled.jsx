import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u3aqqzh7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u3aqqzh7q"/>`,
		"fallback": "kineticons:chakra-ui-logo-filled",
	});
}

export default Component;
