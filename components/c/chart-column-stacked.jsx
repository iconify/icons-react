import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/z/z0b6c2ukf.css';
import '../../css/s/sfcw02sow.css';
import '../../css/v/vt7yeckla.css';
import '../../css/s/sz1x06iiu.css';
import '../../css/n/nd7ybxbhl.css';
import '../../css/j/jaqkp4icj.css';
import '../../css/l/lckakmbbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="z0b6c2ukf"/><path class="sfcw02sow"/><path class="vt7yeckla"/><path class="sz1x06iiu"/><path class="nd7ybxbhl"/><path class="jaqkp4icj"/><path class="lckakmbbg"/></g>`,
		"fallback": "kubai-line:chart-column-stacked",
	});
}

export default Component;
