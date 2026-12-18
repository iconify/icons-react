import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f5f-wu56g.css';
import '../../css/n/nhkuhvizk.css';
import '../../css/e/etugpiv_o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f5f-wu56g"/><path class="nhkuhvizk"/><path class="etugpiv_o"/>`,
		"fallback": "pikaicons:photo-image-duo-stroke",
	});
}

export default Component;
