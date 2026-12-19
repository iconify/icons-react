import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hb3xgf8da.css';
import '../../css/c/c56piyb8b.css';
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
		"content": `<g class="hntgybcog"><path class="hb3xgf8da"/><path class="c56piyb8b"/><path class="za-229b7o"/><path class="eia17o8tu"/></g>`,
		"fallback": "fmicon:cloud-add",
	});
}

export default Component;
