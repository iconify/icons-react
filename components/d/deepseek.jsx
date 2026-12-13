import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z8gpe4orv.css';
import '../../css/j/jje-v2b5l.css';
import '../../css/a/afwstzpnz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z8gpe4orv"/><path class="jje-v2b5l"/><path class="afwstzpnz"/></g>`,
		"fallback": "iconaut:deepseek",
	});
}

export default Component;
