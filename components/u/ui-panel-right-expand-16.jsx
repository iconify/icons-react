import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a5z_d3bka.css';
import '../../css/w/wk8n8abhk.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a5z_d3bka"/><path clip-rule="evenodd" class="wk8n8abhk"/>`,
		"fallback": "qlementine-icons:ui-panel-right-expand-16",
	});
}

export default Component;
