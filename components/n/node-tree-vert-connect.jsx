import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ov9ytgbzy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ov9ytgbzy"/>`,
		"fallback": "qingicon:node-tree-vert-connect",
	});
}

export default Component;
