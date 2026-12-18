import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tfrvldbui.css';
import '../../css/d/dvic_l6xm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tfrvldbui"/><path class="dvic_l6xm"/>`,
		"fallback": "pikaicons:instagram-contrast",
	});
}

export default Component;
