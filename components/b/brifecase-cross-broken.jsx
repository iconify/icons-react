import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/t3c36zbqh.css';
import '../../css/l/lb15e_fcf.css';
import '../../css/t/twd34_bjq.css';
import '../../css/z/zm1zb3biu.css';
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
		"content": `<g class="j7fmnlb4r"><path class="t3c36zbqh"/><path class="lb15e_fcf"/><path class="twd34_bjq"/><path class="zm1zb3biu"/><path class="io7crcb_y"/><path class="a_a9llnql"/><path class="bsqtohbkn"/></g>`,
		"fallback": "fmicon:brifecase-cross-broken",
	});
}

export default Component;
