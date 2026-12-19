import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/miyrvxj4j.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nohj16a3a.css';
import '../../css/a/a405532rf.css';
import '../../css/n/nn230ibdh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="miyrvxj4j secondary"/><g class="dt0cm9dhy primary"><path class="nohj16a3a"/><path class="a405532rf"/><path class="nn230ibdh"/></g>`,
		"fallback": "iconaut:mic-alert-duo",
	});
}

export default Component;
