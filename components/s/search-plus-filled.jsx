import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xv3e-4ber.css';
import '../../css/j/j1u60nbth.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xv3e-4ber"/><path class="j1u60nbth"/>`,
		"fallback": "lucide-extended:search-plus-filled",
	});
}

export default Component;
