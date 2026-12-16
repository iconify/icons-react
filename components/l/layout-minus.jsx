import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cpzu-xbyv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cpzu-xbyv"/>`,
		"fallback": "meteor-icons:layout-minus",
	});
}

export default Component;
