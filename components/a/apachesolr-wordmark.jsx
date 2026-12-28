import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bm6_e_bxc.css';
import '../../css/d/dyag8u0fr.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bm6_e_bxc"/><path class="dyag8u0fr"/>`,
		"fallback": "devicon:apachesolr-wordmark",
	});
}

export default Component;
