import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nel-n_3xq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nel-n_3xq"/>`,
		"fallback": "lucide-extended:navigation-off-filled",
	});
}

export default Component;
