import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b81b9o_go.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b81b9o_go"/>`,
		"fallback": "kineticons:flatpak-logo",
	});
}

export default Component;
