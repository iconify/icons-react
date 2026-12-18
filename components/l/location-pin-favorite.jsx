import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/s/s7oe7mbzp.css';
import '../../css/b/b5mr0ccnw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="s7oe7mbzp"/><path class="b5mr0ccnw"/></g>`,
		"fallback": "biskit:location-pin-favorite",
	});
}

export default Component;
