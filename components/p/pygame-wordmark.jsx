import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hfq-fde4m.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hfq-fde4m"/>`,
		"fallback": "devicon-plain:pygame-wordmark",
	});
}

export default Component;
