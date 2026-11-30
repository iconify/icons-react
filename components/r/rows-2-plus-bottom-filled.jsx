import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tqt1zlicz.css';
import '../../css/u/u9lkcvp8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tqt1zlicz"/><path class="u9lkcvp8c"/>`,
		"fallback": "lucide-extended:rows-2-plus-bottom-filled",
	});
}

export default Component;
