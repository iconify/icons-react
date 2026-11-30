import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gdrym7u_o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gdrym7u_o"/>`,
		"fallback": "kineticons:chatwoot-logo",
	});
}

export default Component;
