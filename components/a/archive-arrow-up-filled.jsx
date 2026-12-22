import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cfwpqsuid.css';
import '../../css/q/qoun3rzlt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="cfwpqsuid"/><path class="qoun3rzlt"/>`,
		"fallback": "lucide-extended:archive-arrow-up-filled",
	});
}

export default Component;
