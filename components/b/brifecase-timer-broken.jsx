import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/t3c36zbqh.css';
import '../../css/z/z-yzjzbgp.css';
import '../../css/o/owlhg4w7h.css';
import '../../css/i/io7crcb_y.css';
import '../../css/a/a_a9llnql.css';
import '../../css/b/bsqtohbkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="t3c36zbqh"/><path class="z-yzjzbgp"/><path class="owlhg4w7h"/><path class="io7crcb_y"/><path class="a_a9llnql"/><path class="bsqtohbkn"/></g>`,
		"fallback": "fmicon:brifecase-timer-broken",
	});
}

export default Component;
