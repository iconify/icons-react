import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h8_-rsnep.css';
import '../../css/e/eq0cn9bif.css';
import '../../css/i/iglvfzb0e.css';
import '../../css/c/cumfr-bgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h8_-rsnep"/><path class="eq0cn9bif"/><path class="h8_-rsnep"/><path class="iglvfzb0e"/><path class="cumfr-bgm"/></g>`,
		"fallback": "kineticons:skull-duotone",
	});
}

export default Component;
