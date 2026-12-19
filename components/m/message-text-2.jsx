import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vx2-p1bjy.css';
import '../../css/d/dkoy2mbih.css';
import '../../css/s/sp3brcchx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vx2-p1bjy"/><path class="dkoy2mbih"/><path class="sp3brcchx"/></g>`,
		"fallback": "fmicon:message-text-2",
	});
}

export default Component;
