import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/l/lyvoucbpb.css';
import '../../css/z/z6sedpbfs.css';
import '../../css/u/u2h34e-rs.css';
import '../../css/q/q0hmrubtc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fowo-6w1j"/><path class="lyvoucbpb"/><path class="z6sedpbfs"/><path class="u2h34e-rs"/><path class="q0hmrubtc"/></g>`,
		"fallback": "biskit:minimize-square",
	});
}

export default Component;
