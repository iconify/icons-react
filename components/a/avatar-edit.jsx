import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xgsljg3me.css';
import '../../css/z/zxg-upb3t.css';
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
		"content": `<g class="hntgybcog"><path class="xgsljg3me"/><path class="zxg-upb3t"/><path class="veaz9nc9f"/><path class="v4apigl1r"/></g>`,
		"fallback": "biskit:avatar-edit",
	});
}

export default Component;
