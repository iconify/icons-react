import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qlqc-wb2y.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qlqc-wb2y"/>`,
		"fallback": "selfhst:jfrog-xray",
	});
}

export default Component;
