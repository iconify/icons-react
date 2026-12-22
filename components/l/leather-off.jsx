import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kj-o5fbmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kj-o5fbmu"/>`,
		"fallback": "lucide:leather-off",
	});
}

export default Component;
