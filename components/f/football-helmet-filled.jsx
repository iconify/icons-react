import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bz19bkt4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="bz19bkt4n"/>`,
		"fallback": "lucide-extended:football-helmet-filled",
	});
}

export default Component;
