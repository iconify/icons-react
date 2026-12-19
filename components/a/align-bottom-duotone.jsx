import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/r5dg0z1le.css';
import '../../css/a/apu2jyivv.css';
import '../../css/i/i4m82hbrv.css';
import '../../css/k/kafp_u-6e.css';
import '../../css/i/iio9c_bks.css';
import '../../css/x/x31ikrmdb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="r5dg0z1le"/><path class="apu2jyivv"/><path class="i4m82hbrv"/></g><path class="kafp_u-6e"/><path class="iio9c_bks"/><path class="x31ikrmdb"/></g>`,
		"fallback": "fmicon:align-bottom-duotone",
	});
}

export default Component;
