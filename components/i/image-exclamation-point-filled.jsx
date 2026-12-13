import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yb00bubtv.css';
import '../../css/v/vpgnnyb5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="yb00bubtv"/><path class="vpgnnyb5l"/>`,
		"fallback": "lucide-extended:image-exclamation-point-filled",
	});
}

export default Component;
