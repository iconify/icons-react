import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sud2gsb7w.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sud2gsb7w"/>`,
		"fallback": "selfhst:keptbox-light",
	});
}

export default Component;
