import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x6dk82bol.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x6dk82bol"/>`,
		"fallback": "devicon-plain:sonarqubeforide-wordmark",
	});
}

export default Component;
