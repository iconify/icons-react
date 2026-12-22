import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/nlhvcwbvf.css';
import '../../css/r/r1d0d43bs.css';
import '../../css/g/glr8lbeom.css';
import '../../css/g/gd3hy2bpn.css';
import '../../css/t/t1vceybyw.css';
import '../../css/g/gztwp7btv.css';
import '../../css/q/qoyncybsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="nlhvcwbvf"/><path class="r1d0d43bs"/><path class="glr8lbeom"/><path class="gd3hy2bpn"/><path class="t1vceybyw"/><path class="gztwp7btv"/><path class="qoyncybsp"/></g>`,
		"fallback": "matita:bug-off",
	});
}

export default Component;
