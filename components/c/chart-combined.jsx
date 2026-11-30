import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/z/z0b6c2ukf.css';
import '../../css/s/sfcw02sow.css';
import '../../css/v/vt7yeckla.css';
import '../../css/c/cr51lxb4f.css';
import '../../css/z/zijyn757i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="z0b6c2ukf"/><path class="sfcw02sow"/><path class="vt7yeckla"/><path class="cr51lxb4f"/><path class="zijyn757i"/></g>`,
		"fallback": "kubai-line:chart-combined",
	});
}

export default Component;
