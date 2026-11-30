import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zuscr4bsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="zuscr4bsc"/>`,
		"fallback": "lucide-extended:square-text-align-top-left-filled",
	});
}

export default Component;
