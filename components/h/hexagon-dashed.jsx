import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/orru29uyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="orru29uyn"/>`,
		"fallback": "qingicon:hexagon-dashed",
	});
}

export default Component;
