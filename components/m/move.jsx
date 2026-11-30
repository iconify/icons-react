import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/p/pvty9psri.css';
import '../../css/s/sd8-l-byi.css';
import '../../css/a/af_4ttt2j.css';
import '../../css/o/o18ilwb3x.css';
import '../../css/z/zeuxgd-su.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h9qe0ib-l"/><path class="pvty9psri"/><path class="sd8-l-byi"/><path class="af_4ttt2j"/><path class="o18ilwb3x"/><path class="zeuxgd-su"/></g>`,
		"fallback": "kubai-duotone:move",
	});
}

export default Component;
