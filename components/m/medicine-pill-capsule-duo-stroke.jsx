import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n4ylghbpm.css';
import '../../css/n/npqzqub_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n4ylghbpm"/><path class="npqzqub_t"/>`,
		"fallback": "pikaicons:medicine-pill-capsule-duo-stroke",
	});
}

export default Component;
