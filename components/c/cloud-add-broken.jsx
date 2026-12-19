import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hb3xgf8da.css';
import '../../css/n/n-pmivbrs.css';
import '../../css/h/hzfn94x4l.css';
import '../../css/z/za-229b7o.css';
import '../../css/e/eia17o8tu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hb3xgf8da"/><path class="n-pmivbrs"/><path class="hzfn94x4l"/><path class="za-229b7o"/><path class="eia17o8tu"/></g>`,
		"fallback": "fmicon:cloud-add-broken",
	});
}

export default Component;
