import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/b/b6ibkqbyk.css';
import '../../css/a/awqtkvbqf.css';
import '../../css/y/yr1350itd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ywa1l_bxk"/><path class="b6ibkqbyk"/><path class="awqtkvbqf"/><path class="yr1350itd"/></g>`,
		"fallback": "fmicon:battery-charging",
	});
}

export default Component;
