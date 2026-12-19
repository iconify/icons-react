import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/asoq-qq1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="asoq-qq1c"/>`,
		"fallback": "qingicon:flag-folded-text",
	});
}

export default Component;
