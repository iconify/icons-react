import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rp2lj7ism.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rp2lj7ism"/>`,
		"fallback": "selfhst:jfrog-runtime",
	});
}

export default Component;
