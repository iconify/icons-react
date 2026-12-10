import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hvnw8qb1x.css';
import '../../css/p/p9h_apccy.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="hvnw8qb1x"/><path class="p9h_apccy"/>`,
		"fallback": "selfhst:farna-control",
	});
}

export default Component;
