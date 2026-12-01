import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e1mwh7xkq.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/ggs_asblz.css';
import '../../css/p/p7y8-cmci.css';
import '../../css/f/flp5aznwg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e1mwh7xkq secondary"/><g class="dt0cm9dhy primary"><path class="ggs_asblz"/><path class="p7y8-cmci"/><path class="flp5aznwg"/></g>`,
		"fallback": "iconaut:text-width-duo",
	});
}

export default Component;
