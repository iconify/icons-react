import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gj1v4gwdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gj1v4gwdx"/>`,
		"fallback": "tabler:avocado-filled",
	});
}

export default Component;
