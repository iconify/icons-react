import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cblfj7bft.css';
import '../../css/q/q3c6vq0bm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cblfj7bft"/><path class="q3c6vq0bm"/>`,
		"fallback": "lucide-extended:square-arrow-right-exit-filled",
	});
}

export default Component;
