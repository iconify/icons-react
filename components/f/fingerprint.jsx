import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y6l6sbbus.css';
import '../../css/l/luun27lju.css';
import '../../css/w/wk72y-byt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y6l6sbbus"/><path class="luun27lju"/><path class="wk72y-byt"/></g>`,
		"fallback": "biskit:fingerprint",
	});
}

export default Component;
