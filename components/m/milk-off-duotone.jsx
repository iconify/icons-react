import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mx9wrzzxx.css';
import '../../css/y/yuf9zwh7j.css';
import '../../css/a/af0t7ab1e.css';
import '../../css/r/r8v4xzbwr.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mx9wrzzxx"/><path class="yuf9zwh7j"/><path class="af0t7ab1e"/><path class="r8v4xzbwr"/><path class="h5aasnoaq"/></g>`,
		"fallback": "kineticons:milk-off-duotone",
	});
}

export default Component;
