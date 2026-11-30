import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/q/qa5cdqq7a.css';
import '../../css/d/dghe2tbkd.css';
import '../../css/c/c7p398u_i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="qa5cdqq7a"/><path class="dghe2tbkd"/><path class="c7p398u_i"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:square-letter-k-duotone",
	});
}

export default Component;
