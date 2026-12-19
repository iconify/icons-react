import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m24vb974d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m24vb974d"/>`,
		"fallback": "qingicon:mirror-vert-top",
	});
}

export default Component;
