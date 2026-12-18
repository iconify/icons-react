import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zq3d0wd7s.css';
import '../../css/t/tgwk2-bhw.css';
import '../../css/v/vs8fbouzt.css';
import '../../css/y/yborswh7o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zq3d0wd7s"/><path class="tgwk2-bhw"/><path class="vs8fbouzt"/><path class="yborswh7o"/></g>`,
		"fallback": "biskit:voicemail-circle",
	});
}

export default Component;
