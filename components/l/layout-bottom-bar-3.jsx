import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/efmf1w62o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="efmf1w62o"/>`,
		"fallback": "qingicon:layout-bottom-bar-3",
	});
}

export default Component;
