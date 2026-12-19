import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ayz_px69o.css';
import '../../css/a/ajjk9tq7d.css';
import '../../css/w/w64jq39kq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ayz_px69o"/><path class="ajjk9tq7d"/><path class="w64jq39kq"/></g>`,
		"fallback": "fmicon:sms-star",
	});
}

export default Component;
