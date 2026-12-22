import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1mt82g7c.css';
import '../../css/g/gcar1gbie.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="n1mt82g7c"/><path class="gcar1gbie"/>`,
		"fallback": "lucide-extended:pen-tool-filled",
	});
}

export default Component;
