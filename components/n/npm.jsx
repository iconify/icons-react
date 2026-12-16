import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jek4hmbhs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jek4hmbhs"/>`,
		"fallback": "meteor-icons:npm",
	});
}

export default Component;
