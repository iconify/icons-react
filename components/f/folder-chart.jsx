import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r2p07t_vd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r2p07t_vd"/>`,
		"fallback": "qingicon:folder-chart",
	});
}

export default Component;
