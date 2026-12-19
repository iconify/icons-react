import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pg3rfl_6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pg3rfl_6r"/>`,
		"fallback": "qingicon:function-play",
	});
}

export default Component;
