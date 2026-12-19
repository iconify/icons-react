import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sjuv9tb1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sjuv9tb1g"/>`,
		"fallback": "qingicon:audio-wave",
	});
}

export default Component;
