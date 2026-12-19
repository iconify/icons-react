import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qrpsw7e9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qrpsw7e9f"/>`,
		"fallback": "qingicon:lightbulb-glow",
	});
}

export default Component;
