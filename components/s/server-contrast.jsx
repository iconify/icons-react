import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z2em80bfo.css';
import '../../css/e/eh4s29bzv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z2em80bfo"/><path class="eh4s29bzv"/>`,
		"fallback": "pikaicons:server-contrast",
	});
}

export default Component;
