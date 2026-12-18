import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jztldqbcs.css';
import '../../css/x/xw3zjbcnk.css';
import '../../css/k/kna5u_b5o.css';
import '../../css/k/kpb67hbwj.css';
import '../../css/w/w2gru2mfi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jztldqbcs"/><path class="xw3zjbcnk"/><path class="kna5u_b5o"/><path class="kpb67hbwj"/><path class="w2gru2mfi"/></g>`,
		"fallback": "biskit:ruler",
	});
}

export default Component;
