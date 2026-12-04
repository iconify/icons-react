import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z7we7hb4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z7we7hb4p"/>`,
		"fallback": "thesvg-color:confidentai",
	});
}

export default Component;
