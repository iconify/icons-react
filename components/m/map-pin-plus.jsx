import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/lhxf968kn.css';
import '../../css/i/iueak9bhd.css';
import '../../css/i/ipdzw4ggo.css';
import '../../css/k/kyqb7vb1b.css';
import '../../css/q/qwji4w4xv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="lhxf968kn"/><path class="iueak9bhd"/><path class="ipdzw4ggo"/><path class="kyqb7vb1b"/><path class="qwji4w4xv"/></g>`,
		"fallback": "matita:map-pin-plus",
	});
}

export default Component;
