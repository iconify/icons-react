import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gwy9lhq5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gwy9lhq5v"/>`,
		"fallback": "qingicon:uikit-select",
	});
}

export default Component;
