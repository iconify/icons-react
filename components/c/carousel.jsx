import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/waqedgb8p.css';
import '../../css/z/zavmsebqk.css';
import '../../css/i/ildjkqhzm.css';
import '../../css/d/dwhx3db6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="waqedgb8p"/><path class="zavmsebqk"/><path class="ildjkqhzm"/><path class="dwhx3db6r"/></g>`,
		"fallback": "kubai-line:carousel",
	});
}

export default Component;
