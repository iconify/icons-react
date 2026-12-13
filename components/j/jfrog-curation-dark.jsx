import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qx7fx5ymf.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qx7fx5ymf"/>`,
		"fallback": "selfhst:jfrog-curation-dark",
	});
}

export default Component;
