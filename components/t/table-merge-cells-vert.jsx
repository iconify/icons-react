import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mnhq4fvbk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mnhq4fvbk"/>`,
		"fallback": "qingicon:table-merge-cells-vert",
	});
}

export default Component;
