import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gda95_2-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gda95_2-f"/>`,
		"fallback": "kineticons:confluence-logo",
	});
}

export default Component;
