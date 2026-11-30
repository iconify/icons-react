import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z7v68eisr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z7v68eisr"/>`,
		"fallback": "kineticons:nomad-logo",
	});
}

export default Component;
