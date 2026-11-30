import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cf_75jbrh.css';
import '../../css/h/hig4cz66t.css';
import '../../css/f/f_d7t571p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="cf_75jbrh"/><path class="hig4cz66t"/><path class="f_d7t571p"/></g>`,
		"fallback": "kubai-line:video-library",
	});
}

export default Component;
