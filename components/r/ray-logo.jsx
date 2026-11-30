import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/spw16m3ro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="spw16m3ro"/>`,
		"fallback": "kineticons:ray-logo",
	});
}

export default Component;
