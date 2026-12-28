import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e5i055ayk.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e5i055ayk"/>`,
		"fallback": "devicon:scrapy",
	});
}

export default Component;
