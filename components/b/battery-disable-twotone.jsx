import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sa_ppxb3l.css';
import '../../css/x/xfyn5abtl.css';
import '../../css/h/h36tkybqn.css';
import '../../css/d/dvc5zpbfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sa_ppxb3l"/><path class="xfyn5abtl"/><path class="h36tkybqn"/><path class="dvc5zpbfl"/></g>`,
		"fallback": "fmicon:battery-disable-twotone",
	});
}

export default Component;
