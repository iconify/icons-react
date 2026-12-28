import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ekwp50hpp.css';
import '../../css/q/quy2pqb3y.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ekwp50hpp"/><path class="quy2pqb3y"/>`,
		"fallback": "devicon:webdriverio",
	});
}

export default Component;
