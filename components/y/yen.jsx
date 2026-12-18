import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z9chncciw.css';
import '../../css/v/v-iwg590k.css';
import '../../css/l/luqkfqb_f.css';
import '../../css/n/n9mxd6ntn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z9chncciw"/><path class="v-iwg590k"/><path class="luqkfqb_f"/><path class="n9mxd6ntn"/></g>`,
		"fallback": "biskit:yen",
	});
}

export default Component;
