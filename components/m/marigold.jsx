import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/pc5rhdbnt.css';
import '../../css/e/eo-kh7bge.css';
import '../../css/y/yle8umhlv.css';
import '../../css/f/fn_-xacum.css';
import '../../css/x/xcgnkw9gd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="pc5rhdbnt wm-shadow"/><path class="eo-kh7bge wm-shadow"/><path class="yle8umhlv"/><path class="fn_-xacum"/><path class="xcgnkw9gd"/></g>`,
		"fallback": "withicons-brutal:marigold",
	});
}

export default Component;
