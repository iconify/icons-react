import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fgi7fjyfa.css';
import '../../css/s/sipycabxv.css';
import '../../css/f/fixxy4gyt.css';
import '../../css/o/oed00irir.css';
import '../../css/n/nrqt6wfjg.css';
import '../../css/j/jjr4lrbrh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fgi7fjyfa"/><path class="sipycabxv"/><path class="fixxy4gyt"/></g><path class="oed00irir"/><path class="nrqt6wfjg"/><path class="jjr4lrbrh"/></g>`,
		"fallback": "fmicon:align-right-duotone",
	});
}

export default Component;
