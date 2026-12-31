import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oqmf5fbbw.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oqmf5fbbw"/>`,
		"fallback": "selfhst:netmedic-light",
	});
}

export default Component;
