import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/habpr3b5p.css';
import '../../css/y/yvv_-hb5b.css';
import '../../css/m/mdzjem-md.css';
import '../../css/h/hr982y0tz.css';
import '../../css/s/s52zzbcai.css';
import '../../css/k/kd0eghoel.css';
import '../../css/f/f3xck3b4v.css';
import '../../css/d/d72ndwu8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="habpr3b5p"/><path class="yvv_-hb5b"/><path class="mdzjem-md"/><path class="hr982y0tz"/><path class="s52zzbcai"/><path class="kd0eghoel"/><path class="f3xck3b4v"/><path class="d72ndwu8j"/></g>`,
		"fallback": "fmicon:driver-broken",
	});
}

export default Component;
