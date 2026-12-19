import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/om_f6hm1p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="om_f6hm1p"/>`,
		"fallback": "qingicon:uikit-dropdown",
	});
}

export default Component;
