import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sa_ppxb3l.css';
import '../../css/r/r21ttrcoi.css';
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
		"content": `<g class="hntgybcog"><path class="sa_ppxb3l"/><path class="r21ttrcoi"/><path class="awqtkvbqf"/><path class="yr1350itd"/></g>`,
		"fallback": "fmicon:battery-charging-twotone",
	});
}

export default Component;
