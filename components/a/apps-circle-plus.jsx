import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c2ok8p9dn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c2ok8p9dn"/>`,
		"fallback": "qingicon:apps-circle-plus",
	});
}

export default Component;
