import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/cnl0hhbxg.css';
import '../../css/n/n0_r3wb3f.css';
import '../../css/d/d7cewdblx.css';
import '../../css/j/jit5vcgzn.css';
import '../../css/n/nvk_7wh6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="cnl0hhbxg"/><path class="n0_r3wb3f"/><path class="d7cewdblx"/><path class="jit5vcgzn"/><path class="nvk_7wh6z"/></g>`,
		"fallback": "matita:toggle-left",
	});
}

export default Component;
