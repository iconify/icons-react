import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/de8xf1b2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="de8xf1b2m"/>`,
		"fallback": "kineticons:google-colab-logo",
	});
}

export default Component;
