import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o-4pcq2cm.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o-4pcq2cm"/>`,
		"fallback": "selfhst:jfrog-ml-light",
	});
}

export default Component;
