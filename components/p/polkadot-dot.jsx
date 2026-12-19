import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i0tnbwlot.css';
import '../../css/y/y6duu-blk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i0tnbwlot"/><path class="y6duu-blk"/></g>`,
		"fallback": "fmicon:polkadot-dot",
	});
}

export default Component;
