import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qn5g44b7m.css';
import '../../css/u/uu9z8g9ru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qn5g44b7m"/><path class="uu9z8g9ru"/>`,
		"fallback": "pikaicons:folder-duo-solid",
	});
}

export default Component;
