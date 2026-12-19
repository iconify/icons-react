import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zj8z-0chr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zj8z-0chr"/>`,
		"fallback": "qingicon:layout-panel-top",
	});
}

export default Component;
