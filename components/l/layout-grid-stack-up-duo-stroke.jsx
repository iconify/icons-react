import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-a86b9uj.css';
import '../../css/j/j4p2wsb9m.css';
import '../../css/m/mdoy-ok0h.css';
import '../../css/m/myu9vzbbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="z-a86b9uj"><path class="j4p2wsb9m"/><path class="mdoy-ok0h"/></g><path class="myu9vzbbz"/>`,
		"fallback": "pikaicons:layout-grid-stack-up-duo-stroke",
	});
}

export default Component;
