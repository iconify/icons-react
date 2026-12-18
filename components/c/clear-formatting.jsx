import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hmvicvbot.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hmvicvbot"/><line x1="10" x2="10" y1="4.5" y2="19.5"/><line x1="15" x2="20" y1="15" y2="20"/><line x1="20" x2="15" y1="15" y2="20"/></g>`,
		"fallback": "nodo:clear-formatting",
	});
}

export default Component;
