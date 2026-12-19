import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p9lyivb5x.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p9lyivb5x"/>`,
		"fallback": "devicon-plain:containerd-wordmark",
	});
}

export default Component;
