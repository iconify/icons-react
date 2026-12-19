import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/atgo7wbsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="atgo7wbsc"/>`,
		"fallback": "fmicon:import-3-bold",
	});
}

export default Component;
