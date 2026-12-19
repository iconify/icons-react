import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_3p3v29z.css';
import '../../css/b/bqw1bcdqo.css';
import '../../css/k/km2oxtbjm.css';
import '../../css/o/om4lnzbpu.css';
import '../../css/g/gpgsmcbcw.css';
import '../../css/u/ulprnablt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h_3p3v29z"/><path class="bqw1bcdqo"/><path class="km2oxtbjm"/><path class="om4lnzbpu"/><path class="gpgsmcbcw"/><path class="ulprnablt"/></g>`,
		"fallback": "fmicon:password-check-broken",
	});
}

export default Component;
