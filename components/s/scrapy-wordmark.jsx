import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/au1qmcb9t.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="au1qmcb9t"/>`,
		"fallback": "devicon:scrapy-wordmark",
	});
}

export default Component;
