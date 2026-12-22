import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/x-q8fzb4y.css';
import '../../css/z/zicpz4bhm.css';
import '../../css/z/z2jq2ibsk.css';
import '../../css/b/bakh08bzp.css';
import '../../css/i/i38_-zi2f.css';
import '../../css/l/lq5vl-bgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="x-q8fzb4y"/><path class="zicpz4bhm"/><path class="z2jq2ibsk"/><path class="bakh08bzp"/><path class="i38_-zi2f"/><path class="lq5vl-bgj"/></g>`,
		"fallback": "matita:pilcrow",
	});
}

export default Component;
