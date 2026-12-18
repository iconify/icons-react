import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rvv506-nr.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rvv506-nr"/>`,
		"fallback": "selfhst:tanium-atlas-dark",
	});
}

export default Component;
