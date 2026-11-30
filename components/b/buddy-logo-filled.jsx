import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h5ykrr_4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h5ykrr_4j"/>`,
		"fallback": "kineticons:buddy-logo-filled",
	});
}

export default Component;
