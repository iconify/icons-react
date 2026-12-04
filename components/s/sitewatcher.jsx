import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t73sy26fo.css';
import '../../css/h/h4wndibgg.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t73sy26fo"/><circle class="h4wndibgg"/>`,
		"fallback": "selfhst:sitewatcher",
	});
}

export default Component;
