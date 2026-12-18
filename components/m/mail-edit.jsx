import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/grzwlac5r.css';
import '../../css/s/sc3w_vtvq.css';
import '../../css/v/veaz9nc9f.css';
import '../../css/v/v4apigl1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="grzwlac5r"/><path class="sc3w_vtvq"/><path class="veaz9nc9f"/><path class="v4apigl1r"/></g>`,
		"fallback": "biskit:mail-edit",
	});
}

export default Component;
