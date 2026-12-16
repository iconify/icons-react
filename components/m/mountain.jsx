import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rt1wd4mtg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rt1wd4mtg"/>`,
		"fallback": "meteor-icons:mountain",
	});
}

export default Component;
