import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cfgyg9btk.css';
import '../../css/i/iosix3mwt.css';
import '../../css/b/bzh4j8b7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cfgyg9btk"/><path class="cfgyg9btk"/><path class="iosix3mwt"/><path class="bzh4j8b7w"/></g>`,
		"fallback": "kineticons:stone-duotone",
	});
}

export default Component;
