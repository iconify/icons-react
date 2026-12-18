import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hud_r31ep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hud_r31ep"/>`,
		"fallback": "kubai-line:chevron-left",
	});
}

export default Component;
