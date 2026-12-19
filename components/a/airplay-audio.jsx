import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xi8p5bqmt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xi8p5bqmt"/>`,
		"fallback": "qingicon:airplay-audio",
	});
}

export default Component;
