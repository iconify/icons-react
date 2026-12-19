import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kcexr0o6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kcexr0o6r"/>`,
		"fallback": "qingicon:layout-panel-top-2",
	});
}

export default Component;
