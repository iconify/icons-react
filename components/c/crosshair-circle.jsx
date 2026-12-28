import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/ggn3dmzkj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ggn3dmzkj"/>`,
		"fallback": "tabler:crosshair-circle",
	});
}

export default Component;
