import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p1_62jb5l.css';
import '../../css/x/xzh-adceq.css';
import '../../css/i/ihtetgbui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p1_62jb5l"/><path class="xzh-adceq"/><path class="ihtetgbui"/></g>`,
		"fallback": "biskit:video",
	});
}

export default Component;
