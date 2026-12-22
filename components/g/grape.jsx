import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gq5ezw3gm.css';
import '../../css/x/x5jjr040d.css';
import '../../css/m/mbemrpbzr.css';
import '../../css/n/n8nq8iqcs.css';
import '../../css/q/qfi_mqifv.css';
import '../../css/v/vgv8cqbwe.css';
import '../../css/h/hfop5zb1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="gq5ezw3gm"/><path class="x5jjr040d"/><path class="mbemrpbzr"/><path class="n8nq8iqcs"/><path class="qfi_mqifv"/><path class="vgv8cqbwe"/><path class="hfop5zb1b"/></g>`,
		"fallback": "matita:grape",
	});
}

export default Component;
