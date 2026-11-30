import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eozz8yb6f.css';
import '../../css/x/xh53g488y.css';
import '../../css/s/s2j8_ohki.css';
import '../../css/o/od2rfnbhy.css';
import '../../css/c/cng45s7lr.css';
import '../../css/k/kx60iob4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="eozz8yb6f"/><path class="xh53g488y"/><path class="s2j8_ohki"/><path class="od2rfnbhy"/><path class="cng45s7lr"/><path class="kx60iob4q"/></g>`,
		"fallback": "kubai-line:dice",
	});
}

export default Component;
