import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vl_pnt2au.css';
import '../../css/s/swznl7bnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vl_pnt2au"/><path class="swznl7bnd"/>`,
		"fallback": "pikaicons:openai-contrast",
	});
}

export default Component;
