import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hybva0bra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hybva0bra"/>`,
		"fallback": "tabler:border-all-split-horizontal",
	});
}

export default Component;
