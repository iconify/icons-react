import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lq_0o8qhd.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lq_0o8qhd"/>`,
		"fallback": "devicon-plain:knative",
	});
}

export default Component;
