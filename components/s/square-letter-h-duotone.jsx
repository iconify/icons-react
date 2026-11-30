import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/q/qa5cdqq7a.css';
import '../../css/n/nsffbxvzg.css';
import '../../css/x/x1_r36phd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="qa5cdqq7a"/><path class="nsffbxvzg"/><path class="x1_r36phd"/><path class="irrffbcbq"/></g>`,
		"fallback": "kineticons:square-letter-h-duotone",
	});
}

export default Component;
