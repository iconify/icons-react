import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/o/omiuhib9d.css';
import '../../css/l/lr69ohvht.css';
import '../../css/t/to-g7feek.css';
import '../../css/r/rvtuvmt4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="omiuhib9d"/><path class="lr69ohvht"/><path class="to-g7feek"/><path class="rvtuvmt4n"/></g>`,
		"fallback": "kineticons:dice-four-duotone",
	});
}

export default Component;
