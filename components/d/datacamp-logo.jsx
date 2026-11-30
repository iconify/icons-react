import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wst3nhzid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wst3nhzid"/>`,
		"fallback": "kineticons:datacamp-logo",
	});
}

export default Component;
