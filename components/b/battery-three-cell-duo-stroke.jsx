import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qi4iqdggy.css';
import '../../css/q/qyknklbbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qi4iqdggy"/><path class="qyknklbbj"/>`,
		"fallback": "pikaicons:battery-three-cell-duo-stroke",
	});
}

export default Component;
