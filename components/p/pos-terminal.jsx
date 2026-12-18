import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ye007ebig.css';
import '../../css/l/l4jqf5bxa.css';
import '../../css/l/l22l3lbil.css';
import '../../css/c/c7pashb-o.css';
import '../../css/u/uoee961up.css';
import '../../css/x/xrant9b7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ye007ebig"/><path class="l4jqf5bxa"/><rect class="l22l3lbil"/><circle class="c7pashb-o"/><circle class="uoee961up"/><circle class="xrant9b7t"/></g>`,
		"fallback": "nodo:pos-terminal",
	});
}

export default Component;
