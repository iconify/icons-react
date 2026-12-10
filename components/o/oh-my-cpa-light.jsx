import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sd8m2-b2e.css';
import '../../css/x/x4b-mqqlh.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sd8m2-b2e"/><path class="x4b-mqqlh"/>`,
		"fallback": "selfhst:oh-my-cpa-light",
	});
}

export default Component;
