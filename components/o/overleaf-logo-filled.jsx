import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-mhvdb1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-mhvdb1c"/>`,
		"fallback": "kineticons:overleaf-logo-filled",
	});
}

export default Component;
