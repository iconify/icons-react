import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m-ssgmv-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m-ssgmv-x"/>`,
		"fallback": "qingicon:user-6",
	});
}

export default Component;
