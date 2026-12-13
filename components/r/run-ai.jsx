import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t2_pq3goz.css';
import '../../css/v/v27v-8bsy.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t2_pq3goz"/><path class="v27v-8bsy"/>`,
		"fallback": "selfhst:run-ai",
	});
}

export default Component;
