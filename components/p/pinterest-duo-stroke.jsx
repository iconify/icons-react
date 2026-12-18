import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rh2f-3b7v.css';
import '../../css/x/xs0kat2si.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rh2f-3b7v"/><path class="xs0kat2si"/>`,
		"fallback": "pikaicons:pinterest-duo-stroke",
	});
}

export default Component;
