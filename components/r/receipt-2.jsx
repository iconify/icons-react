import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/l/lw2r7xl0l.css';
import '../../css/e/ecvn4zb1u.css';
import '../../css/f/fkj0lnppd.css';
import '../../css/r/r8wu8jb6d.css';
import '../../css/u/u-486rk2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="lw2r7xl0l"/><path class="ecvn4zb1u"/><path class="fkj0lnppd"/><path class="r8wu8jb6d"/><path class="u-486rk2w"/></g>`,
		"fallback": "biskit:receipt-2",
	});
}

export default Component;
