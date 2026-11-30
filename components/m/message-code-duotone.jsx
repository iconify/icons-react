import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jcbc7rpks.css';
import '../../css/e/ecv93tbzs.css';
import '../../css/d/de5sfacya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jcbc7rpks"/><path class="ecv93tbzs"/><path class="de5sfacya"/><path class="jcbc7rpks"/></g>`,
		"fallback": "kineticons:message-code-duotone",
	});
}

export default Component;
