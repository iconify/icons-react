import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c5msdlbvx.css';
import '../../css/x/xomsf6buj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="c5msdlbvx"/><path class="xomsf6buj"/>`,
		"fallback": "lucide-extended:app-window-mac-x-filled",
	});
}

export default Component;
