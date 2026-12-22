import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pev-_ybop.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pev-_ybop"/>`,
		"fallback": "lucide-extended:mouse-pointer-2-filled",
	});
}

export default Component;
