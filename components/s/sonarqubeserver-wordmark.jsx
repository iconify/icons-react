import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jw1a2r8nn.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jw1a2r8nn"/>`,
		"fallback": "devicon-plain:sonarqubeserver-wordmark",
	});
}

export default Component;
