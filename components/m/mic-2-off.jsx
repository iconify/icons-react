import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9idvmbuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s9idvmbuj"/>`,
		"fallback": "qingicon:mic-2-off",
	});
}

export default Component;
