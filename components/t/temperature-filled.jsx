import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h5en62bgz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h5en62bgz"/>`,
		"fallback": "tabler:temperature-filled",
	});
}

export default Component;
