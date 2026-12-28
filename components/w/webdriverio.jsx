import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gjtv5sbgh.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gjtv5sbgh"/>`,
		"fallback": "devicon-plain:webdriverio",
	});
}

export default Component;
