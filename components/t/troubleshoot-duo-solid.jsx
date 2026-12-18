import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jnv5uwbcn.css';
import '../../css/d/dhlc37dfg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jnv5uwbcn"/><path class="dhlc37dfg"/>`,
		"fallback": "pikaicons:troubleshoot-duo-solid",
	});
}

export default Component;
