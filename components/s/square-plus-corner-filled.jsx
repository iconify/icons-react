import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c2h1yqjpr.css';
import '../../css/q/qb2gh7q5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c2h1yqjpr"/><path class="qb2gh7q5f"/>`,
		"fallback": "lucide-extended:square-plus-corner-filled",
	});
}

export default Component;
