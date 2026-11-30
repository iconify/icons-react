import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qtaw_feqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qtaw_feqw"/>`,
		"fallback": "kineticons:ruff-logo-filled",
	});
}

export default Component;
