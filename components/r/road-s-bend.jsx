import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/slwi2fbys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="slwi2fbys"/>`,
		"fallback": "qingicon:road-s-bend",
	});
}

export default Component;
