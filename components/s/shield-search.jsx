import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/euwxft3om.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="euwxft3om"/>`,
		"fallback": "qingicon:shield-search",
	});
}

export default Component;
