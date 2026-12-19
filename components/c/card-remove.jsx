import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/brxz4pbyf.css';
import '../../css/m/m4k57zndv.css';
import '../../css/u/uq-_5wbsq.css';
import '../../css/l/leff18bgh.css';
import '../../css/j/j6w1n0bsz.css';
import '../../css/e/eu9eu6b7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="brxz4pbyf"/><path class="m4k57zndv"/><path class="uq-_5wbsq"/><path class="leff18bgh"/><path class="j6w1n0bsz"/><path class="eu9eu6b7h"/></g>`,
		"fallback": "fmicon:card-remove",
	});
}

export default Component;
