import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vfvsk8nbi.css';
import '../../css/k/k6rppdbwi.css';
import '../../css/t/tsy2ywbpb.css';
import '../../css/e/e2gcfz0ax.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vfvsk8nbi"/><path class="k6rppdbwi"/><path class="tsy2ywbpb"/><path class="e2gcfz0ax"/><path class="z-tmt_byv"/></g>`,
		"fallback": "fmicon:bucket-circle-broken",
	});
}

export default Component;
