import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rhi2tjc1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rhi2tjc1m"/>`,
		"fallback": "qingicon:stethoscope",
	});
}

export default Component;
