import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q-drw6bqr.css';
import '../../css/r/rv9qkrbql.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q-drw6bqr"/><path class="rv9qkrbql"/>`,
		"fallback": "lucide-extended:vibrate-off-filled",
	});
}

export default Component;
