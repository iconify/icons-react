import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vzqn5obys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vzqn5obys"/>`,
		"fallback": "tabler:chart-bar-x-axis",
	});
}

export default Component;
