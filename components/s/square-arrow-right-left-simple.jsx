import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uwx3pmbdg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uwx3pmbdg"/>`,
		"fallback": "qingicon:square-arrow-right-left-simple",
	});
}

export default Component;
