import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nab1g79tt.css';
import '../../css/x/xtxuaub7x.css';
import '../../css/x/x2lfwobhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="nab1g79tt"/><path class="xtxuaub7x"/><circle class="x2lfwobhc"/></g>`,
		"fallback": "nodo:user-journey",
	});
}

export default Component;
