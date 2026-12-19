import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nbu5uzbdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nbu5uzbdo"/>`,
		"fallback": "qingicon:uikit-input-number",
	});
}

export default Component;
