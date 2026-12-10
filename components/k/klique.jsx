import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/om54udw2v.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="om54udw2v"/>`,
		"fallback": "selfhst:klique",
	});
}

export default Component;
