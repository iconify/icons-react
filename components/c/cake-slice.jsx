import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/asv9obbqb.css';
import '../../css/n/n6a5fsugt.css';
import '../../css/j/jl60owgha.css';
import '../../css/q/qjx8enf7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="asv9obbqb"/><path class="n6a5fsugt"/><path class="jl60owgha"/><path class="qjx8enf7z"/></g>`,
		"fallback": "matita:cake-slice",
	});
}

export default Component;
