import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dn-ilo3ha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dn-ilo3ha"/>`,
		"fallback": "kineticons:dash-logo",
	});
}

export default Component;
