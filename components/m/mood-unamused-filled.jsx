import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gfkn-eb6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gfkn-eb6t"/>`,
		"fallback": "tabler:mood-unamused-filled",
	});
}

export default Component;
