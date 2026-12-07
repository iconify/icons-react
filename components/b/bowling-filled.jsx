import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w15ww4mwx.css';
import '../../css/u/uxuy90b5w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w15ww4mwx"/><path class="uxuy90b5w"/>`,
		"fallback": "lucide-extended:bowling-filled",
	});
}

export default Component;
