import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xr3hw2bzd.css';
import '../../css/e/eufxk7r2o.css';
import '../../css/d/d59gavlic.css';
import '../../css/k/kg308ct5o.css';
import '../../css/i/imc7jy2vg.css';
import '../../css/s/sis4-ojup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xr3hw2bzd"/><path class="eufxk7r2o"/><path class="d59gavlic"/><path class="kg308ct5o"/><path class="imc7jy2vg"/><path class="sis4-ojup"/></g>`,
		"fallback": "fmicon:printer-slash-bold",
	});
}

export default Component;
