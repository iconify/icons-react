import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ci958qv5r.css';
import '../../css/v/vysx-toqj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ci958qv5r"/><path class="vysx-toqj"/>`,
		"fallback": "pikaicons:alert-circle-duo-solid",
	});
}

export default Component;
