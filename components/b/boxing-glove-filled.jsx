import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_9yt1h1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="t_9yt1h1b"/>`,
		"fallback": "lucide-extended:boxing-glove-filled",
	});
}

export default Component;
