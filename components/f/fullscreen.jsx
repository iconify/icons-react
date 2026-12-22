import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/g4w2winqk.css';
import '../../css/i/ia3onashn.css';
import '../../css/z/z_e8zdbsz.css';
import '../../css/a/a3j5nhnve.css';
import '../../css/f/fwjp-eb1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="g4w2winqk"/><path class="ia3onashn"/><path class="z_e8zdbsz"/><path class="a3j5nhnve"/><path class="fwjp-eb1n"/></g>`,
		"fallback": "matita:fullscreen",
	});
}

export default Component;
