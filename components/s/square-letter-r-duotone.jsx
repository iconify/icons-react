import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/d/dghe2tbkd.css';
import '../../css/v/v0c54neer.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="dghe2tbkd"/><path class="v0c54neer"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:square-letter-r-duotone",
	});
}

export default Component;
