import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vw62-r_3g.css';
import '../../css/d/dp1y96ldo.css';
import '../../css/i/i3oktacjn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vw62-r_3g wm-k"/><path class="dp1y96ldo wm-k"/><path class="i3oktacjn wm-deco"/>`,
		"fallback": "withicons-bauhaus:jalebi",
	});
}

export default Component;
