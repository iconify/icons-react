import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pku_qbckr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pku_qbckr"/>`,
		"fallback": "qingicon:chart-area-no-axes",
	});
}

export default Component;
