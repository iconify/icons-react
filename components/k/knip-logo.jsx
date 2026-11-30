import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pynnjt47a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pynnjt47a"/>`,
		"fallback": "kineticons:knip-logo",
	});
}

export default Component;
