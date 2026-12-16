import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rj_v_qeze.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rj_v_qeze"/>`,
		"fallback": "devicon-plain:obsidian",
	});
}

export default Component;
