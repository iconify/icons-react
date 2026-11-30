import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pe5k7pbxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pe5k7pbxf"/>`,
		"fallback": "kineticons:collabora-online-logo",
	});
}

export default Component;
