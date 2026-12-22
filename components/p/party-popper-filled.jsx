import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tbg_06b7k.css';
import '../../css/v/vnch8rb9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="tbg_06b7k"/><path class="vnch8rb9b"/>`,
		"fallback": "lucide-extended:party-popper-filled",
	});
}

export default Component;
