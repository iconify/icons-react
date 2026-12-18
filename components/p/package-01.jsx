import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q4zj_jbec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q4zj_jbec"/>`,
		"fallback": "pikaicons:package-01",
	});
}

export default Component;
