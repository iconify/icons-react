import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jz0hnacxf.css';
import '../../css/n/nvd09szuz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="jz0hnacxf"/><path class="nvd09szuz"/>`,
		"fallback": "lucide-extended:circle-dollar-sign-off-filled",
	});
}

export default Component;
