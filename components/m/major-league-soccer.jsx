import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wmg5npomu.css';

const viewBox = {"width":206.743,"height":38.483};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wmg5npomu"/>`,
		"fallback": "thesvg-color:major-league-soccer",
	});
}

export default Component;
