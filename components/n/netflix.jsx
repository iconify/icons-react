import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tv78i4b6o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tv78i4b6o"/>`,
		"fallback": "cbi:netflix",
	});
}

export default Component;
