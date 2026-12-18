import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o-7o13bwx.css';
import '../../css/j/jumc56bvv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o-7o13bwx"/><path class="jumc56bvv"/>`,
		"fallback": "pikaicons:log-out-right-contrast",
	});
}

export default Component;
