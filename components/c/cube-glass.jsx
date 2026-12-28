import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zyu6w9bmv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zyu6w9bmv"/>`,
		"fallback": "tabler:cube-glass",
	});
}

export default Component;
