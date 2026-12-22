import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/s_71xrbri.css';
import '../../css/a/ag5gr0bqs.css';
import '../../css/o/o3h2y89fq.css';
import '../../css/d/da4_w-zci.css';
import '../../css/j/js5748bbn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="s_71xrbri"/><path class="ag5gr0bqs"/><path class="o3h2y89fq"/><path class="da4_w-zci"/><path class="js5748bbn"/></g>`,
		"fallback": "matita:satellite",
	});
}

export default Component;
