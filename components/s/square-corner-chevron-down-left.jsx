import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dgq39tbiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dgq39tbiw"/>`,
		"fallback": "qingicon:square-corner-chevron-down-left",
	});
}

export default Component;
