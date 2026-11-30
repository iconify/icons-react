import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vyx97_d9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vyx97_d9a"/>`,
		"fallback": "kineticons:warp-logo",
	});
}

export default Component;
