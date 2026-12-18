import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o1untr7ko.css';
import '../../css/p/pn74_ebvi.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="o1untr7ko"/><path class="pn74_ebvi"/>`,
		"fallback": "selfhst:passwork-bridge",
	});
}

export default Component;
