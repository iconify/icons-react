import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/ddd1lvb-z.css';
import '../../css/s/sd--jxn3r.css';
import '../../css/y/yu9il7bdq.css';
import '../../css/a/aj_5kzb3p.css';
import '../../css/t/tc5aujbzy.css';
import '../../css/w/wif942bbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ddd1lvb-z"/><circle class="sd--jxn3r"/><circle class="yu9il7bdq"/><circle class="aj_5kzb3p"/><circle class="tc5aujbzy"/><circle class="wif942bbx"/></g>`,
		"fallback": "nodo:cloud-snow-heavy",
	});
}

export default Component;
