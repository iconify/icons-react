import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/a/ah9u18ouf.css';
import '../../css/u/uzmclv6tb.css';
import '../../css/e/eh23apblh.css';
import '../../css/j/jzpm-bv_z.css';
import '../../css/x/xu5_pw-dt.css';
import '../../css/i/i_mew3b3l.css';
import '../../css/g/gujq6cb7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ah9u18ouf"/><path class="uzmclv6tb"/><path class="eh23apblh"/><path class="jzpm-bv_z"/><path class="xu5_pw-dt"/><path class="i_mew3b3l"/><path class="gujq6cb7t"/></g>`,
		"fallback": "kineticons:faucet-duotone",
	});
}

export default Component;
