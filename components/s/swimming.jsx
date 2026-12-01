import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ui2mv8bse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ui2mv8bse"/>`,
		"fallback": "tabler:swimming",
	});
}

export default Component;
