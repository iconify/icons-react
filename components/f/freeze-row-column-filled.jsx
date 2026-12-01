import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oii1ugb0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oii1ugb0i"/>`,
		"fallback": "tabler:freeze-row-column-filled",
	});
}

export default Component;
