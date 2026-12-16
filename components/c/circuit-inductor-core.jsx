import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v_5802xxb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v_5802xxb"/>`,
		"fallback": "tabler:circuit-inductor-core",
	});
}

export default Component;
