import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p6wa3hbsn.css';
import '../../css/r/rsfajjbaj.css';
import '../../css/i/ivbjo9byy.css';
import '../../css/n/ne8lc8ayb.css';
import '../../css/p/podvg3bmv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p6wa3hbsn"/><path class="rsfajjbaj"/><path class="ivbjo9byy"/><path class="ne8lc8ayb"/><path class="podvg3bmv"/></g>`,
		"fallback": "fmicon:ram-2-twotone",
	});
}

export default Component;
