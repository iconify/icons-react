import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jtixnbbza.css';
import '../../css/d/dnossusjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jtixnbbza"/><path class="dnossusjh"/>`,
		"fallback": "lucide-extended:user-round-star-filled",
	});
}

export default Component;
