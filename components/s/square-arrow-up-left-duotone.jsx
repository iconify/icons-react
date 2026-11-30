import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/e/evso_3bzt.css';
import '../../css/s/sjcatripz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="evso_3bzt"/><path class="sjcatripz"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:square-arrow-up-left-duotone",
	});
}

export default Component;
