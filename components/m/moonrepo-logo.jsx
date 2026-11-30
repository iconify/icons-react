import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/me3xv0b3a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="me3xv0b3a"/>`,
		"fallback": "kineticons:moonrepo-logo",
	});
}

export default Component;
