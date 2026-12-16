import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zy2crhb_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zy2crhb_u"/>`,
		"fallback": "meteor-icons:airplay",
	});
}

export default Component;
